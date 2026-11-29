// Builds the SkyLaunch in-game client for every version and copies the jars to
// resources/client, where the launcher picks them up.
//
//   npm run build:client            build all
//   npm run build:client -- fabric  only the Fabric builds (every version in client-mod/fabric/versions)
//   npm run build:client -- forge   only 1.8.9 Forge
//
// The builds need different Java versions to run Gradle:
//   Fabric       -> JDK 25        (set SKYLAUNCH_JDK25 to its folder, or JAVA_HOME)
//   Forge 1.8.9  -> JDK 17 or 21  (set SKYLAUNCH_JDK17 to its folder, or JAVA_HOME)
// Forge also downloads Java 8 for compiling by itself.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'resources', 'client');
const win = process.platform === 'win32';

const { FABRIC_VERSIONS } = require('../src/core/clientmod');

// One Fabric target per Minecraft version, built from the same folder with -Pmc=<version>.
const targets = [
  ...FABRIC_VERSIONS.map((mc) => ({
    key: 'fabric', label: `fabric ${mc}`, dir: 'client-mod/fabric', jdkEnv: 'SKYLAUNCH_JDK25',
    args: [`-Pmc=${mc}`], jarPrefix: `skylaunch-client-fabric-${mc}-`, name: `skylaunch-client-fabric-${mc}.jar`,
  })),
  { key: 'forge', label: 'forge 1.8.9', dir: 'client-mod/forge189', jdkEnv: 'SKYLAUNCH_JDK17', args: [], jarPrefix: 'skylaunch-client-forge-1.8.9-', name: 'skylaunch-client-forge-1.8.9.jar' },
];

const wanted = process.argv.slice(2);
const list = targets.filter((t) => !wanted.length || wanted.includes(t.key));
fs.mkdirSync(out, { recursive: true });

let failed = false;
for (const t of list) {
  const key = t.label;
  const dir = path.join(root, t.dir);
  const env = { ...process.env };
  if (process.env[t.jdkEnv]) env.JAVA_HOME = process.env[t.jdkEnv];
  console.log(`\n== Building ${key} (JAVA_HOME=${env.JAVA_HOME || 'system default'})`);
  const r = spawnSync(win ? 'gradlew.bat' : './gradlew', ['clean', 'build', '--no-daemon', ...t.args], { cwd: dir, env, stdio: 'inherit', shell: win });
  if (r.status !== 0) {
    console.error(`!! ${key} build failed. Copy the first error above and send it over.`);
    failed = true;
    continue;
  }
  const libs = path.join(dir, 'build', 'libs');
  const jar = fs.readdirSync(libs).find((f) => f.startsWith(t.jarPrefix) && f.endsWith('.jar') && !/-(sources|dev|all)\.jar$/.test(f));
  if (!jar) {
    console.error(`!! ${key}: no jar found in ${libs}`);
    failed = true;
    continue;
  }
  fs.copyFileSync(path.join(libs, jar), path.join(out, t.name));
  console.log(`== ${key}: copied ${jar} -> resources/client/${t.name}`);
}
process.exit(failed ? 1 : 0);

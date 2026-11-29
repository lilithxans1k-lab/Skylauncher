package dev.skylaunch.client.module;

/**
 * GLFW key codes (how Minecraft numbered keys up to 26.2) to the key names Minecraft uses in
 * every version. Lets a binding saved by a 26.2 profile carry over when the profile moves to
 * 26.3, which numbers keys the SDL way.
 */
public final class GlfwKeys {
    private GlfwKeys() {}

    public static String id(int glfw) {
        if (glfw >= 65 && glfw <= 90) return "key.keyboard." + (char) ('a' + glfw - 65);
        if (glfw >= 48 && glfw <= 57) return "key.keyboard." + (char) ('0' + glfw - 48);
        if (glfw >= 290 && glfw <= 314) return "key.keyboard.f" + (glfw - 289);
        if (glfw >= 320 && glfw <= 329) return "key.keyboard.keypad." + (glfw - 320);
        switch (glfw) {
            case 32: return "key.keyboard.space";
            case 39: return "key.keyboard.apostrophe";
            case 44: return "key.keyboard.comma";
            case 45: return "key.keyboard.minus";
            case 46: return "key.keyboard.period";
            case 47: return "key.keyboard.slash";
            case 59: return "key.keyboard.semicolon";
            case 61: return "key.keyboard.equal";
            case 91: return "key.keyboard.left.bracket";
            case 92: return "key.keyboard.backslash";
            case 93: return "key.keyboard.right.bracket";
            case 96: return "key.keyboard.grave.accent";
            case 256: return "key.keyboard.escape";
            case 257: return "key.keyboard.enter";
            case 258: return "key.keyboard.tab";
            case 259: return "key.keyboard.backspace";
            case 260: return "key.keyboard.insert";
            case 261: return "key.keyboard.delete";
            case 262: return "key.keyboard.right";
            case 263: return "key.keyboard.left";
            case 264: return "key.keyboard.down";
            case 265: return "key.keyboard.up";
            case 266: return "key.keyboard.page.up";
            case 267: return "key.keyboard.page.down";
            case 268: return "key.keyboard.home";
            case 269: return "key.keyboard.end";
            case 280: return "key.keyboard.caps.lock";
            case 340: return "key.keyboard.left.shift";
            case 341: return "key.keyboard.left.control";
            case 342: return "key.keyboard.left.alt";
            case 343: return "key.keyboard.left.win";
            case 344: return "key.keyboard.right.shift";
            case 345: return "key.keyboard.right.control";
            case 346: return "key.keyboard.right.alt";
            case 347: return "key.keyboard.right.win";
            case 348: return "key.keyboard.menu";
            default: return null;
        }
    }
}

use std::io::{self, Write};
fn main() {
    // Secret transformation key
    let key: [u8; 8] = [0x13, 0x37, 0x42, 0x69, 0xAB, 0xCD, 0xEF, 0x01];

    println!("Welcome to the Reverse Challenge!");
    println!("You must find the original input string to match the secret output.");

    // The actual flag
    let flag = "eycc{b7b_tarek_awy}";

    // Hide it by obfuscating
    let secret_output = obfuscate(flag, &key);
    println!("Secret output: {:?}", secret_output);

    print!("Enter your guess: ");
    io::stdout().flush().unwrap();

    let mut input = String::new();
    io::stdin().read_line(&mut input).unwrap();
    let input = input.trim();
    if obfuscate(input, &key) == secret_output {
        println!("🎉 Congratulations! You cracked it!");
    } else {
        println!("❌ Nope! Try again...");
    }
}

// Obfuscation function: combines reverse, XOR, and bit shifts
fn obfuscate(input: &str, key: &[u8]) -> Vec<u8> {
    let mut bytes: Vec<u8> = input.bytes().collect();

    // Reverse the string
    bytes.reverse();

    // XOR with key cyclically
    for i in 0..bytes.len() {
        bytes[i] ^= key[i % key.len()];
    }

    // Circular left shift by 3 bits
    for byte in &mut bytes {
        *byte = (*byte << 3) | (*byte >> 5);
    }

    bytes
}

// Deobfuscation (reverse of obfuscate)
fn deobfuscate(input: &[u8], key: &[u8]) -> String {
    let mut bytes = input.to_vec();

    // Circular right shift by 3 bits (undo left shift)
    for byte in &mut bytes {
        *byte = (*byte >> 3) | (*byte << 5);
    }

    // XOR with key again (same as encryption)
    for i in 0..bytes.len() {
        bytes[i] ^= key[i % key.len()];
    }

    // Reverse back
    bytes.reverse();

    String::from_utf8(bytes).unwrap()
}

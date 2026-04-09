fn main() {
    let parts = ["fze", "f{7", "i0f", "Gco", "bhx", "zwr", "4j}"];
    let encrypted: String = parts.concat();
    let flag = decrypt_with_fibonacci(&encrypted);

    println!("{}", encrypted);
}

fn encrypt_with_fibonacci(text: &str) -> String {
    let fib_seq = fibonacci_sequence(text.len());
    let mut result = String::new();

    for (i, ch) in text.chars().enumerate() {
        if ch.is_ascii_alphabetic() {
            let base = if ch.is_ascii_lowercase() { b'a' } else { b'A' };
            let shift = (fib_seq[i] % 26) as u8;
            let new_char = (((ch as u8 - base + shift) % 26) + base) as char;
            result.push(new_char);
        } else {
            result.push(ch);
        }
    }
    result
}
fn decrypt_with_fibonacci(text: &str) -> String {
    let fib_seq = fibonacci_sequence(text.len());
    let mut result = String::new();

    for (i, ch) in text.chars().enumerate() {
        if ch.is_ascii_alphabetic() {
            let base = if ch.is_ascii_lowercase() { b'a' } else { b'A' };
            let shift = (fib_seq[i] % 26) as u8;

            let new_char = (((ch as u8 - base + 26 - shift) % 26) + base) as char;
            result.push(new_char);
        } else {
            result.push(ch);
        }
    }
    result
}

fn fibonacci_sequence(n: usize) -> Vec<u32> {
    let mut seq = vec![1, 1];
    for i in 2..n {
        let next = seq[i - 1] + seq[i - 2];
        seq.push(next);
    }
    seq
}

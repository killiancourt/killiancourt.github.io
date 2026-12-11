---
layout: post
title: "all about passwords"
date: 2026-10-11 12:00:00
description: Exploring password security, human behavior, password cracking techniques, and defenses against credential-based attacks.
tags: cybersecurity passwords authentication cryptography
categories: technical-research
featured: false
---

## Introduction

If you are reading this blog, most likely you have used a password before. If you haven't, I would be worried because they are the base layer of protection for sensitive information on almost every website.

Passwords are the keys to our digital identities. They have been one of the most widely used methods of authentication, and will likely remain so for the foreseeable future. However passwords, if not handled carefully, can be cracked. It is worthwhile to understand how to create and manage passwords to reduce the risk of security breaches. 

Despite advancements in cybersecurity, password security remains a significant concern. Passwords often serve as the first line of defense. Their compromise can have widespread consequences. 

What makes passwords so vulnerable? Why do people continue to use weak passwords, how do attackers compromise them, and what can individuals and organizations do to protect themselves? This blog is dedicated to explore the world of passwords, from password complexity to password cracking and defense. 

## 1. The World's Most Common Passwords

First, we need to look at the most common passwords to see why they are so popular—and in this case, popular means bad (common equates to known and known equates to vulnerable). According to a dataset analyzed by NordPass in 2024, some of the world's most commonly used passwords were remarkably simple.

<figure style="text-align: center; margin: 2rem 0;">
  <img
    src="{{ '/assets/img/blogs/all-about-passwords/most-common-passwords.png' | relative_url }}"
    alt="The world's 25 most common passwords in 2024, ranked by frequency of use."
    style="width: 100%; max-width: 600px; height: auto; border-radius: 6px;"
    loading="lazy">
  <figcaption style="font-size: 0.85rem; color: var(--global-text-color-light); margin-top: 0.75rem;">
    Figure 1. The World's Most Common Passwords.
    Visualization by Visual Capitalist.
    Data source: <a href="https://nordpass.com/most-common-passwords/">NordPass (2024)</a>.
  </figcaption>
</figure>

These passwords demonstrate a common problem in cybersecurity: people frequently prioritize convenience over security.

## 2. Why Do People Use Weak Passwords?

You probably realized it already, but all these passwords share the same quality in that they are all very memorable. For most people, they think using a different password for every application is irksome. And the thought of installing a password manager is bothersome.

For example, a password such as `123456` is much easier to remember than a randomly generated combination of letters, numbers, and symbols.

This isn't your fault, the human brain tends to chase short-term satisfaction rather than long term because it feels so much easier to create a short, simple password than a long, complicated one.

Others may put too much trust in modern security systems. They fail to realize that technology alone is not 100% foolproof and that most systems heavily rely on the human aspect.

To provide a scope on how dangerous this can be, in 2017, Equifax suffered a data breach that impacted 147 million customers. You can read more about it <a href="https://www.breachsense.com/blog/equifax-data-breach/">here</a>.

## 3. How Passwords Are Stored

Before understanding password cracking, it is important to understand how passwords are stored.

Secure applications should not store passwords in plaintext. Instead, they use cryptographic hashing to transform passwords into fixed-length values known as hashes.

A hash function is designed to be a one-way function, meaning that recovering the original input from its output should be computationally difficult.

When a user attempts to log in, the system processes the submitted password and verifies it against the stored password hash.

However, if an attacker obtains a database containing password hashes, they may attempt to recover the original passwords by testing possible inputs and comparing the resulting hashes.

This is known as offline password cracking.

Modern password storage systems should also use unique salts and specialized password-hashing algorithms to make these attacks more computationally expensive.

## 4. What Is Password Cracking?

<div style="text-align: center; font-style: italic; font-size: 1.15rem; line-height: 1.8; max-width: 700px; margin: 2rem auto;">

  <p>
    59% of passwords are crackable in under an hour. That means in a room with 10 people, 6 out of those 10 would have their data compromised – and all it takes is a modern computing hardware and a bit of know-how.
  </p>

  <p style="font-size: 0.95rem;">
    — <a href="https://www.kaspersky.com/blog/password-can-be-hacked-in-one-hour/51469/"
         target="_blank"
         rel="noopener noreferrer">Kaspersky, 2024</a>
  </p>

</div>

So, when we refer to password cracking, we are normally referring the process of cracking one's hash and ultimately stealing your credentials for unauthorized access. (If your passwords are stored as plain text in a database, imagine a sql injection to get your entire database dumped!) 

Password cracking can involve manual guessing, automated techniques, and specialized software. These tools are commonly referred to as 'password crackers'.

Although that may sound tedious, humans have evolved tools to automate this process. Hence, why it is so dangerous to use and repeat common and easy passwords. With the evolution of AI, this process is getting easier and easier.

### Online vs. Offline Password Attacks

Password attacks can generally be divided into two categories.

| Attack Type | Description |
| --- | --- |
| Online attacks | Attempting authentication directly against a website or application |
| Offline attacks | Attempting to recover passwords from previously obtained password hashes |

Online attacks may be restricted by account lockouts, rate limits, and security monitoring.

Offline attacks are not subject to the original application's login limits. Their effectiveness depends on password strength, the hashing algorithm, and available computing resources.

## 5. The Psychology Behind Password Attacks

### Who Do Attackers Target?

Not all accounts have the same value to an attacker. Like most criminals, the main goal is for financial gain and ransom, but can include espionage, political (hacktivism), and revenge.

These hackers target your passwords as they are your main line of defense and rely on the human aspect, which is prone to errors. For most appliances, valid credentials are seen as enough to authenticate the user. 

More often times than not, hackers will target high position personnel because they have more access to sensitive information. System administrators, domain administrators, and database administrators are particularly valuable targets because their accounts may have elevated privileges and access to sensitive information. The compromise of a privileged account can have consequences far beyond the account itself. It may expose additional systems, confidential data, and other user accounts.

### Why Attackers Have an Advantage

Attackers often benefit from two factors:

- Time and patience.
- Automation and increasingly sophisticated password-cracking technologies.

Defenders, on the other hand, must balance security with usability. Excessively restrictive authentication policies may prevent legitimate users from accessing their accounts.

This creates a challenge for organizations attempting to prevent credential-based attacks without disrupting normal operations.

## 6. Common Password Attacks

### 6.1 Password Guessing

One of the most popular ways to gain access is to just simply guess a password and hope for the best. A random guess password attack rarely succeeds because of the vast amount of available passwords but it's success rate can be boosted if the attackers knows information about the target. This is because most passwords are associated with familiar subjects such as pet names, address, and hobbies—all of which can be easily attained from social media.

Usernames are often relatively predictable. In many cases, an individual's email address also serves as their username.

Common examples of weak password patterns include:

- Sequential numbers or letters.
- Variations of the word "password."
- Birthdays and other memorable dates.
- Names of relatives or pets.
- Favorite foods, colors, or hobbies.
- Predictable substitutions of letters with numbers.

Information shared publicly on social media can further increase the risks associated with passwords based on personal information.

Password guessing attacks usually leave evidence in logs of failed password guesses that can lead to notifications for targeted individuals.

### 6.2 Dictionary Attacks

Dictionary attacks leverage a dictionary of popular passwords against an account using automated techniques. They exploit the fact that human-generated passwords frequently contain recognizable words, names, and predictable variations. Like Password Guessing attacks, the process of attaining credentials can be sped up with knowledge of the individual and the passwords length and complexity requirement.

To mimic real passwords, some dictionaries might mix in special characters. Although a weakness of dictionary attacks are that they only work if passwords are real words such. If you were to use a passphrase, this would most likely evade a dictionary attack attempt. Dictionary attacks are less effective against sufficiently long, randomly generated passwords that do not follow recognizable patterns.

### 6.3 Brute-Force Attacks

A brute-force attack systematically explores possible password combinations. It uses an automated technique that tries all possible password combinations. The effectiveness of brute force depends heavily on password length, the number of possible characters, and the computational resources available. This method is very efficient for passwords short in length but can take years for longer passwords.

The number of possible combinations can be expressed as:

$$
N = C^L
$$

Where:

- $N$ is the total number of possible combinations.
- $C$ is the number of available characters.
- $L$ is the password length.

Assuming an alphanumeric character set contains 62 possible characters, including numbers (0–9), uppercase letters (A–Z), and lowercase letters (a–z), the number of possible password combinations increases exponentially with password length.

| Password Length | Example | Calculation | Possible Combinations |
|---:|:---|:---:|---:|
| 4 | `Pas1` | 62⁴ | 14,776,336 |
| 5 | `J4sOn` | 62⁵ | 916,132,832 |
| 6 | `Io39ce` | 62⁶ | 56,800,235,584 |
| 7 | `Uc333xZ` | 62⁷ | 3,521,614,606,208 |
| 8 | `Yn8xw316` | 62⁸ | 218,340,105,584,896 |
| 9 | `u82nv3ypp` | 62⁹ | 13,537,086,546,263,552 |
| 10 | `i83CH1d47s` | 62¹⁰ | 839,299,365,868,340,224 |

As shown in the table, adding just one more character increases the number of possible password combinations by a factor of 62. This demonstrates why password length plays such an important role in defending against brute-force attacks.

However, the actual time required to crack a password also depends on the hashing algorithm, available hardware, and whether the password was generated randomly.

### 6.4 Credential Stuffing

Credential stuffing uses previously leaked passwords to try and gain access to an account. Hackers can get these credentials off the dark web or by physically taking it. This is different from dictionary and brute force attacks as it automates password authentican on previous used passwords instead of trying every single combination or using a list of words.

For example, if credentials from one website are exposed in a data breach, other accounts using the same credentials may also become vulnerable.

This demonstrates how a security breach affecting one organization can create risks for users of entirely unrelated services.

Individuals can check whether their email addresses have appeared in known data breaches using:

[Have I Been Pwned](https://haveibeenpwned.com/)

### 6.5 Password Spraying

Password spraying is a credential-based attack that attempts to access many accounts by using a few common passwords. Conceptually, this is the opposite of a brute force password attack. Brute force attempts to gain authorized access to a single account by repeatedly pumping large quantities of password combinations.

During a password spraying attack, the threat actor attempts a single, commonly used password (such as “12345678” or “Passw0rd”) against many accounts before proceeding to attempt a second password, thus avoiding account lockouts.

Organizations can reduce this risk through multi-factor authentication, compromised-password screening, and monitoring authentication activity across accounts.

### Comparing Password Attacks

| Attack | Primary Weakness Exploited |
| --- | --- |
| Password guessing | Predictable personal information and patterns |
| Dictionary attack | Common words and familiar passwords |
| Brute force | Insufficient password length and randomness |
| Credential stuffing | Password reuse |
| Password spraying | Common passwords across multiple accounts |

Although these attacks differ in methodology, they all demonstrate how weaknesses in password selection and authentication systems can create security vulnerabilities.

## 7. Social Engineering and Human-Based Attacks

<div style="text-align: center; font-style: italic; font-size: 1.15rem; line-height: 1.8; max-width: 700px; margin: 2rem auto;">

  <p>
    Social Enginnering is an attempt to trick someone into revealing information (e.g., a password) that can be used to attack systems or networks.
  </p>

  <p style="font-size: 0.95rem;">
    — <a href="https://csrc.nist.gov/glossary/term/social_engineering"
         target="_blank"
         rel="noopener noreferrer">NIST</a>
  </p>

</div>

Not every password attack requires sophisticated technology. Social engineering involves psychological manipulation designed to trick individuals into revealing sensitive information or making security mistakes. Instead of attacking a cryptographic system directly, social engineering targets the person using it. 

The increasing sophistication of artificial intelligence, deepfakes, and automated communications introduces additional challenges in determining whether an interaction is legitimate.

### 7.1 Phishing

Phishing involves deceptive communications that impersonate legitimate individuals or organizations. It attempts to steal credentials typically though emails, texts, and phone calls. They do this by pretending to be a trustworthy source. Phishing utilize fear and panic to trick the target into handing over private information.

<figure style="text-align: center; margin: 2rem 0;">
  <img
    src="{{ '/assets/img/blogs/all-about-passwords/phishing.webp' | relative_url }}"
    alt="Diagram illustrating a phishing attack"
    style="width: 100%; max-width: 600px; height: auto; border-radius: 6px;"
    loading="lazy">
  <figcaption style="font-size: 0.85rem; color: var(--global-text-color-light); margin-top: 0.75rem;">
    Figure 2. Phishing
  </figcaption>
</figure>

A common example is a fraudulent email claiming that a user's password has been compromised and that immediate action is required.

These messages often create a false sense of urgency to discourage careful consideration.

Users should avoid accessing password-reset pages through suspicious links and instead navigate directly to the organization's official website.

<a href="https://phishingquiz.withgoogle.com/"
         target="_blank"
         rel="noopener noreferrer">Here is a quick google quiz on detecting fishing</a>

### 7.2 Vishing/Deepfake

Vishing, or voice phishing, relies on deceptive phone calls rather than written messages.

Attackers may impersonate banks, technical support representatives, or other trusted organizations.

Like phishing, vishing frequently relies on urgency, fear, and trust to influence a victim's decisions.

AI-generated voices introduce another challenge by making impersonation increasingly convincing. You've probably heard of deepfakes before on social media platforms. Although they can be used for content, many attackers utilize deepfakes to mimic a real human being.

### 7.3 Password Reset Abuse

Password reset mechanisms are designed to help legitimate users regain access to their accounts.

However, weaknesses in identity verification can allow these mechanisms to be abused. For example, threat actors can take advantage of the design weakness to request a password reset and create their own password for the user's account.

This illustrates why account recovery procedures must be treated as an important part of authentication security rather than simply a convenience feature.

## 8. Hash-Based Attacks

### 8.1 Rainbow Table Attacks

Websites don't store passwords as they are because if there was a data breach, the passwords would be out in the open with no 2nd layer of protection. That's why they convert passwords into hashes. Hashing is a mathematical function that converts an input into a list of unreadable characters. This means that each input exactly correlates to an exact output.

<figure style="text-align: center; margin: 2rem 0;">
  <img
    src="{{ '/assets/img/blogs/all-about-passwords/sha256.webp' | relative_url }}"
    alt="SHA256 Generator"
    style="width: 100%; max-width: 600px; height: auto; border-radius: 6px;"
    loading="lazy">
  <figcaption style="font-size: 0.85rem; color: var(--global-text-color-light); margin-top: 0.75rem;">
    Figure 3. SHA256 Generator. Data source: <a href="https://tools.keycdn.com/sha256-online-generator">KeyCDN SHA256 Generator</a>
  </figcaption>
</figure>

Above, I hashed the popular password '123456' and it resulted in '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92'. 

A rainbow table is a table that contains the hash of commonly used passwords usually from data breaches. If a hacker manages to infiltrates an application and finds a hash, they can compare it to a rainbow table and figure out the password. 

Rainbow table attacks demonstrate why storing unsalted password hashes is insecure. A unique salt makes identical passwords produce different stored values, reducing the usefulness of precomputed tables.

### 8.2 Pass-the-Hash Attacks

Pass-the-hash (PtH) is a technique associated with authentication protocols such as NT LAN Manager (NTLM).

Rather than recovering the original human-readable password, an attacker may abuse an obtained password hash as authentication material. 

Pass-the-Hash (PtH) allows an attacker to authenticate to a resource by using the underlying NT LAN Manager (NTLM) hash of a user’s password, in lieu of using the account’s actual human-readable password.

This differs from conventional password cracking because the original password does not necessarily need to be discovered.

Pass-the-hash demonstrates that protecting authentication material is just as important as protecting passwords themselves.

## 9. The Problem of Password Reuse

One of the most significant weaknesses in password security is password reuse.

Google, in partnership with Harris Poll, surveyed a nationally representative sample of 3000 adults (ages 16-50+) living in the U.S. to understand their beliefs and behaviors around online security. According to these figures, 65% of respondents reused passwords across at least some of their accounts.

<figure style="text-align: center; margin: 2rem 0;">
  <img
    src="{{ '/assets/img/blogs/all-about-passwords/password-reuse.webp' | relative_url }}"
    alt="password resuse"
    style="width: 100%; max-width: 600px; height: auto; border-radius: 6px;"
    loading="lazy">
  <figcaption style="font-size: 0.85rem; color: var(--global-text-color-light); margin-top: 0.75rem;">
    Figure 4. Password Reuse  
    Data source: <a href="https://atlanticdatasecurity.com/hubfs/AtlanticDataSecurity_August2024/pdf/google_security_infographic.pdf?utm_source=chatgpt.com#page=1">Google and Harris Poll (2019)</a>. 
  </figcaption>
</figure>

Password reuse creates a chain reaction. Even if a user creates a strong password, reusing it across multiple services increases the consequences of a single data breach.

A strong password is not necessarily a secure password if it has already been compromised elsewhere.

## 10. What Makes a Strong Password?

In today's digital world, passwords are the keys to our personal information. Yet not all passwords provide the same level of security.

Strong password practices include:

- Prioritizing password length. Minimum length of a password should be 8 characters. Although the ideal length of a password is to be at least 12 characters long.
- Using randomly generated passwords or long, unpredictable passphrases. Usage of all characters (e.g. Lower/upper case, special characters, numbers).
- Don’t use sequential numbers or letters.
- Avoid using personal information (e.g. pets name, favorite hobbies, etc).

Examples of a “strong” password

 - **#S3cur!TyR0cks#**
 - **MdBe3c&4afden!**
 - **MyBentleyDr3@ms*** 

Other best practices include:

- Use a different password for every website or application that requires login credentials
- Frequently change passwords
- Changing passwords when they are suspected or known to be compromised.
- Although uppercase letters, lowercase letters, numbers, and special characters can increase the number of possible combinations, predictable substitutions do not necessarily make a password secure.

Length, randomness, and uniqueness are particularly important. For example, a randomly generated password may be more resistant to guessing than a familiar word with predictable character substitutions. 

Passwords should never be reused simply because they appear sufficiently complicated.

## 11. Password Managers

Remembering a different, sufficiently strong password for every website is difficult.

Password managers address this problem by allowing users to generate and securely store unique passwords.

### Common Features of Password Managers

| Feature | Purpose |
| --- | --- |
| Secure password generation | Generates random passwords |
| Encrypted storage | Safeguards passwords using strong cryptographic methods |
| Auto-fill and auto-login | Integrates with browser and apps for streamlined logins |
| Cross-platform compatibility | Supports various devices and platforms, ensuring password access anywhere |
| Secure sharing | Allows safe password sharing with trusted contacts |
| Emergency access | Provides designated recovery options |
| Multi-factor authentication | Adds another layer of vault protection |

Examples of password managers include:

- [Bitwarden](https://bitwarden.com/)
- [Keeper](https://www.keepersecurity.com/)
- [KeePass](https://keepass.info/)
- [1Password](https://1password.com/)

Password managers help users avoid choosing between convenience and security.

Instead of memorizing dozens of passwords, users can protect their password vault with a strong master password and additional authentication measures.

## 12. Defending Against Password Attacks

Password security is a shared responsibility between individuals and organizations.

### For Individuals

- Use long, unique passwords.
- Use a reputable password manager.
- Enable multi-factor authentication whenever possible.
- Avoid using publicly available personal information in passwords.
- Remain cautious of suspicious emails, phone calls, and password-reset requests.
- Change passwords that have been exposed in data breaches.

### For Organizations

- Use secure, salted password-hashing algorithms.
- Implement multi-factor authentication.
- Monitor suspicious authentication activity.
- Screen passwords against known compromised-password lists.
- Protect privileged accounts.
- Apply the principle of least privilege.
- Strengthen identity verification and account recovery procedures.
- Educate employees about social engineering.

No single security mechanism can prevent every password attack. Effective protection requires multiple layers of defense.

## 13. Key Takeaways

Passwords demonstrate an important principle in cybersecurity: security is not solely a technological problem, but also a human one.

While cryptographic algorithms and authentication systems provide technical protection, their effectiveness can be undermined by predictable passwords, password reuse, social engineering, and insecure implementation.

Studying password attacks reveals how human behavior, mathematics, cryptography, and computer systems intersect.

Understanding how passwords are compromised is therefore just as important as understanding how to create strong ones.

Ultimately, password security is not about creating the most complicated password possible. It is about designing authentication practices that remain secure while being practical enough for people to use consistently.

## References

1. [NordPass — Most Common Passwords](https://nordpass.com/most-common-passwords/)
2. [Kaspersky — Passwords That Can Be Hacked in One Hour](https://www.kaspersky.com/blog/password-can-be-hacked-in-one-hour/51469/)
3. [BeyondTrust — Password Cracking 101: Attacks and Defenses Explained](https://www.beyondtrust.com/blog/entry/password-cracking-101-attacks-defenses-explained)
4. [Okta — Password Hacking](https://www.okta.com/en-au/identity-101/password-hacker/)
5. [Have I Been Pwned](https://haveibeenpwned.com/)
6. [Trevino, Aranza. “What Makes a Strong Password? Tips for Creating Strong Passwords.” Keeper Security Blog, 31 Aug. 2023](https://www.keepersecurity.com/blog/2023/08/31/what-makes-a-strong-password/)
7. [Shelwell, Gareth. “10 Tips To Create A Strong Password In 2026.” Can I Phish Blog, accessed 19 Jan. 2026](https://caniphish.com/blog/how-to-create-strong-passwords)
8. [Authentication Cheat Sheet.” OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
9. [V6 Authentication.” OWASP Application Security Verification Standard 5.0, OWASP](https://asvs.owasp.org/)



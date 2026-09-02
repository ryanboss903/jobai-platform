const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

function countWords(html) {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().split(/\s+/).length;
}

const LESSON_CONTENTS = {
  1: `
<h2>Understanding the Digital Threat Landscape</h2>
<p>Every day, billions of people connect to the internet — browsing, shopping, banking, communicating, and working. This digital ecosystem creates extraordinary opportunities, but also extraordinary risks. Cybersecurity is the practice of protecting systems, networks, and data from digital attacks, unauthorized access, and damage. In today's interconnected world, cybersecurity is not just an IT concern — it is a fundamental life skill that affects everyone from students to CEOs, from market traders to government officials.</p>

<p>Understanding the threat landscape is the first step to protecting yourself. Just as you lock your door because you understand the risk of theft, you practice cybersecurity because you understand digital threats. This lesson provides a comprehensive overview of the threats, the actors behind them, and their motivations — with a particular focus on the African context where mobile-first internet usage creates unique challenges.</p>

<h3>What is a Cyber Attack?</h3>
<p>A cyber attack is any deliberate attempt to breach an information system, data, or network. Attacks can target individuals, businesses, governments, or critical infrastructure. The goals vary — stealing data, disrupting services, demanding ransom, spying, or simply causing chaos.</p>

<p>Cyber attacks have evolved dramatically. In the early days, attacks were often experiments by curious programmers exploring the boundaries of computer systems. Today, cybercrime is a sophisticated, organized industry generating over $8 trillion annually — making it the third-largest "economy" in the world if measured by GDP. This figure surpasses the GDP of every country except the United States and China, illustrating the scale of the problem we face.</p>

<p>In Africa specifically, the African Union estimates that cybercrime costs the continent approximately $3.5 billion annually. As more Africans come online — with internet penetration growing from 28% in 2017 to over 40% today — the attack surface expands exponentially. Every new smartphone, every new mobile money account, every new social media profile is a potential target.</p>

<h3>Types of Cyber Threats</h3>
<ul>
<li><strong>Malware:</strong> Malicious software designed to harm or exploit systems. Includes viruses (attach to files and spread when executed), worms (self-replicate across networks without user interaction), trojans (disguised as legitimate software — you download what appears to be a useful tool but it contains hidden malicious code), spyware (secretly monitors your activity including keystrokes, browsing, and files), and adware (displays unwanted advertisements and may track your browsing habits). Modern malware is often a combination of these types, with a single piece of malicious software incorporating virus, spyware, and backdoor capabilities.</li>
<li><strong>Ransomware:</strong> One of the most devastating forms of malware. It encrypts your files — documents, photos, databases, backups — and demands payment in cryptocurrency for the decryption key. Often delivered via email attachments or compromised websites. Ransomware can cripple hospitals, schools, and businesses. In 2023, ransomware attacks on African organizations increased by 25%, with healthcare and financial services being the primary targets. Some variants now employ double extortion: encrypting your data AND threatening to publish it publicly if you refuse to pay.</li>
<li><strong>Phishing:</strong> Fraudulent communications (usually emails, but also SMS, social media messages, and phone calls) that appear to come from trusted sources. The goal is to trick you into revealing passwords, credit card numbers, or other sensitive information. Spear phishing targets specific individuals with personalized messages. In Kenya and Nigeria, phishing campaigns often impersonate mobile money providers like M-Pesa or banks like Equity Bank, using urgent language about account verification or pending transactions.</li>
<li><strong>Man-in-the-Middle (MitM):</strong> An attacker intercepts communication between two parties, potentially reading, modifying, or injecting data. Common on unsecured Wi-Fi networks in hotels, airports, and cafes. When you connect to a public Wi-Fi network without a VPN, an attacker on the same network can potentially see everything you do — every website you visit, every form you fill out, every password you type.</li>
<li><strong>SQL Injection:</strong> Attackers insert malicious code into database queries through vulnerable input fields on websites. If a website's login form doesn't properly sanitize input, an attacker can enter specially crafted text that causes the database to reveal its contents. This can expose entire databases of customer information — names, emails, passwords, and financial data.</li>
<li><strong>Zero-Day Exploits:</strong> Attacks that exploit vulnerabilities unknown to the software vendor. No patch exists because the vendor doesn't know about the flaw yet. These are the most dangerous attacks because there is no defense available until the vendor discovers and patches the vulnerability. Zero-day exploits are sold on dark web markets for hundreds of thousands to millions of dollars.</li>
<li><strong>DDoS (Distributed Denial of Service):</strong> Overwhelms a website or service with traffic from thousands of sources, making it unavailable to legitimate users. Often used against businesses, government websites, and financial services. In Africa, DDoS attacks have been used to disrupt banking services and government portals during politically sensitive periods.</li>
<li><strong>Insider Threats:</strong> Current or former employees, contractors, or business partners with legitimate access who misuse their privileges. This can be intentional (data theft, sabotage) or unintentional (accidental data sharing, falling for phishing). Insider threats are particularly dangerous because the attacker already has authorized access to systems and data.</li>
</ul>

<h3>Threat Actors: Who is Attacking?</h3>
<p>Understanding who is attacking helps predict their methods and motivations. Threat actors exist on a spectrum from curious teenagers to nation-state intelligence agencies:</p>
<ul>
<li><strong>Script Kiddies:</strong> Inexperienced individuals using pre-made tools and tutorials found online. Motivation: curiosity, reputation among peers, or proving themselves. They don't create their own attack tools — they download and use existing ones. Skill level: low, but they can still cause significant damage because the tools they use are often powerful. A script kiddie with a DDoS tool can take down a small business website.</li>
<li><strong>Cybercriminals:</strong> Organized groups motivated by financial gain. They run ransomware-as-a-service operations (where they lease ransomware to affiliates who carry out attacks and share profits), steal credit cards, commit identity fraud, and operate illegal marketplaces. They operate like businesses with customer support (yes, ransomware gangs have help desks), affiliate programs (recruiting partners to distribute their malware), and quality assurance (testing their malware against antivirus products before deployment).</li>
<li><strong>Hacktivists:</strong> Politically or socially motivated attackers. They deface websites, leak documents, or disrupt services to advance a cause. Examples include groups like Anonymous and their operations against various governments and corporations. In Africa, hacktivists have targeted government websites to protest censorship, corruption, and human rights abuses.</li>
<li><strong>State-Sponsored Actors:</strong> Government-funded groups conducting espionage, sabotage, or warfare. They have enormous resources, advanced tools, and can operate for years without detection. They target critical infrastructure, government agencies, defense contractors, and dissidents. Multiple African nations have been accused of deploying state-sponsored hacking teams against neighbors and domestic opposition.</li>
<li><strong>Corporate Spies:</strong> Competitors or insiders stealing trade secrets, intellectual property, or customer data for competitive advantage. This is particularly relevant in industries like mining, telecommunications, and financial services across Africa.</li>
<li><strong>Terrorists:</strong> Using cyber attacks to cause physical harm, disrupt critical services, or spread fear. While less common than other threat actors, the potential impact is severe — imagine a cyber attack on a power grid or water treatment facility.</li>
</ul>

<h3>The Cyber Kill Chain</h3>
<p>Most cyber attacks follow a predictable sequence called the Cyber Kill Chain (developed by Lockheed Martin). Understanding this chain helps you defend at each stage:</p>
<ol>
<li><strong>Reconnaissance:</strong> The attacker gathers information about the target — email addresses, job titles, technology stack, organizational structure, social media profiles. In Africa, this might involve scraping LinkedIn for employee information at a target bank, or monitoring social media for patterns that reveal when someone is away from home (making them vulnerable to physical theft of devices).</li>
<li><strong>Weaponization:</strong> Creating the attack tool — malware embedded in a document, a phishing email template, or a custom exploit. For African targets, this might include phishing emails written in Swahili, Yoruba, or other local languages, impersonating mobile money providers or local banks.</li>
<li><strong>Delivery:</strong> Sending the attack to the target — phishing email, malicious link, infected USB drive, or social media message. In East Africa, SMS-based delivery (smishing) is particularly common because of the high mobile phone usage and the trust people place in text messages from "official" sources.</li>
<li><strong>Exploitation:</strong> The attack triggers — a vulnerability is exploited, the malware runs, or the user is tricked into entering their credentials on a fake login page. This is the moment the trap springs.</li>
<li><strong>Installation:</strong> Malware establishes persistence — it installs itself to survive restarts and remain undetected. It might create startup entries, modify system files, or install itself as a service. The goal is to maintain access even if the initial attack vector is discovered and removed.</li>
<li><strong>Command and Control:</strong> The attacker establishes remote access to the compromised system. The malware contacts a command and control (C2) server, typically using encrypted channels to avoid detection. The attacker can now issue commands, exfiltrate data, or deploy additional tools.</li>
<li><strong>Actions on Objectives:</strong> The attacker achieves their goal — stealing data, encrypting files, deploying ransomware, conducting surveillance, or causing damage. This is the endgame, but by this stage, the attacker may have had access for weeks or months.</li>
</ol>

<h3>The African Cybersecurity Landscape</h3>
<p>Africa faces unique cybersecurity challenges that differ from those in North America or Europe:</p>
<ul>
<li><strong>Rapid digital adoption:</strong> Mobile banking and internet usage are growing faster than security awareness and infrastructure. Millions of people are coming online for the first time, often without basic digital literacy. They are prime targets for social engineering attacks because they lack the experience to recognize threats.</li>
<li><strong>Mobile-first continent:</strong> Most Africans access the internet via smartphones, which have different security profiles than computers. Mobile malware, SMS-based attacks, and mobile money fraud are disproportionately common. Many users don't install security updates or understand app permissions.</li>
<li><strong>Limited cybersecurity workforce:</strong> Africa faces a shortage of trained cybersecurity professionals — estimated at 100,000+ unfilled positions. This means organizations struggle to defend themselves, and individuals have limited access to expert advice.</li>
<li><strong>Regulatory fragmentation:</strong> Cybersecurity laws vary widely across countries, creating gaps that attackers exploit. Cross-border cybercrime is difficult to investigate and prosecute when the attacker, victim, and infrastructure are in different jurisdictions.</li>
<li><strong>Common attacks:</strong> Mobile money fraud, SIM swapping, social engineering, and phishing are particularly prevalent. In Kenya alone, the Communications Authority reported over 24 million cyber threat events in a single quarter. Nigeria's EFCC (Economic and Financial Crimes Commission) processes thousands of cybercrime cases annually.</li>
<li><strong>Infrastructure challenges:</strong> Unreliable electricity, intermittent internet connectivity, and older devices that can't run current software create additional vulnerabilities. Users may delay security updates because they can't afford the data or electricity to download them.</li>
</ul>

<h3>Real-World Case Studies</h3>
<p><strong>Case Study 1: The 2023 African Union Summit Attack</strong></p>
<p>During the African Union summit, cybersecurity researchers identified coordinated phishing campaigns targeting African government officials. The emails appeared to come from the AU secretariat and contained documents about summit agendas. In reality, the attachments contained malware designed to steal diplomatic communications. This attack highlighted how state-sponsored actors target African political institutions.</p>

<p><strong>Case Study 2: Kenyan Mobile Money Fraud Ring</strong></p>
<p>In 2022, Kenyan police dismantled a fraud ring that had stolen over KES 50 million (approximately $400,000) through a combination of SIM swapping and social engineering. The attackers would call victims pretending to be Safaricom customer service, claiming there was a problem with their M-Pesa account. They would then convince victims to share their PINs or OTPs, giving the attackers full access to their mobile money accounts. The ring operated for over a year before being caught.</p>

<p><strong>Case Study 3: Nigerian Business Email Compromise</strong></p>
<p>A Lagos-based import/export company lost $2.3 million when an employee received an email that appeared to come from the company's CEO. The email requested an urgent wire transfer to a new supplier account. The employee processed the transfer without verifying through a separate channel. The fraudulent account was immediately drained through a series of cryptocurrency conversions. Business Email Compromise (BEC) scams cost African businesses hundreds of millions of dollars annually.</p>

<h3>The Cost of Cybercrime</h3>
<p>The financial impact extends far beyond the immediate attack:</p>
<ul>
<li><strong>Direct costs:</strong> Ransom payments (often demanded in Bitcoin or other cryptocurrency), stolen funds, investigation costs, legal fees, and regulatory fines. For small businesses, even a modest attack can cost thousands of dollars they cannot afford.</li>
<li><strong>Indirect costs:</strong> Business downtime (average of 21 days for ransomware), lost customers who lose trust, reputational damage that takes years to rebuild, and employee productivity losses during and after the incident.</li>
<li><strong>Recovery costs:</strong> System rebuilding, security upgrades, employee retraining, and ongoing monitoring. Many organizations discover that the recovery costs far exceed the initial attack costs.</li>
<li><strong>Opportunity costs:</strong> Management distraction, delayed projects, lost competitive advantage, and the inability to focus on growth because resources are diverted to incident response.</li>
</ul>
<p>For small businesses, the average cost of a cyber attack is $120,000 — often enough to force closure. In Africa, where small and medium enterprises form the backbone of the economy, this is particularly devastating. For individuals, identity theft can take years to resolve and cost thousands of dollars in legal fees, lost wages, and damaged credit.</p>

<h3>Why Individuals are Targeted</h3>
<p>You might think you're too small to be a target, but attackers don't always target you directly — they target you as a stepping stone:</p>
<ul>
<li><strong>Access to larger targets:</strong> Your work email might be the entry point to your employer's network. By compromising your personal account, attackers can pivot to corporate systems, accessing databases, financial records, and customer data worth far more than your personal information.</li>
<li><strong>Identity theft:</strong> Your personal information is valuable for fraud. Your name, ID number, date of birth, and address can be used to open bank accounts, take out loans, or commit tax fraud in your name. In Africa, where ID systems are less robust than in developed countries, identity theft can be particularly difficult to resolve.</li>
<li><strong>Botnets:</strong> Your device can be hijacked to attack others without your knowledge. Malware can turn your phone or computer into part of a botnet — a network of compromised devices used to launch DDoS attacks, send spam, or mine cryptocurrency. You might be contributing to cybercrime without knowing it.</li>
<li><strong>Social engineering:</strong> Your social media profiles provide information for targeted attacks. Your posts reveal your routines, relationships, interests, and travel plans. Attackers use this information to craft convincing personalized messages.</li>
<li><strong>Financial theft:</strong> Your mobile money account, bank account, and credit card information are direct targets. In Africa, where mobile money adoption is extremely high, this is a primary motivation for cybercriminals.</li>
</ul>

<h3>The Human Factor</h3>
<p>Technology alone cannot prevent cyber attacks. Over 90% of successful attacks start with human error — clicking a malicious link, using a weak password, falling for a social engineering trick, or failing to update software. Cybersecurity is ultimately about human behavior. The most sophisticated firewall is useless if someone plugs in an infected USB drive. The strongest encryption is irrelevant if someone shares their password over the phone.</p>

<p>This is both a challenge and an opportunity. You don't need to be a technical expert to be significantly more secure. Simple behavioral changes — like verifying email senders, using strong passwords, and keeping software updated — stop the vast majority of attacks. Studies show that implementing basic cybersecurity hygiene prevents over 80% of common attacks.</p>

<p>The key insight is that cybersecurity is not about being perfect — it's about being a harder target than the next person. Attackers, like thieves, tend to go for the easiest opportunity. If you implement basic protections, most attackers will move on to easier targets.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Cybercrime generates over $8 trillion annually — it is the world's third-largest "economy" — and costs Africa approximately $3.5 billion per year.</li>
<li>Common threats include malware, ransomware, phishing, DDoS, SQL injection, and zero-day exploits. Each has distinct characteristics and defense strategies.</li>
<li>Threat actors range from curious script kiddies to organized cybercriminal enterprises and state-sponsored intelligence operations.</li>
<li>Most attacks follow the Cyber Kill Chain: reconnaissance, weaponization, delivery, exploitation, installation, command and control, actions on objectives. Defending at any stage can break the chain.</li>
<li>Africa faces unique challenges: rapid digital adoption outpacing security awareness, mobile-first usage patterns, a cybersecurity workforce shortage, and regulatory fragmentation across borders.</li>
<li>Over 90% of successful attacks start with human error — behavioral changes are the most effective and accessible defense for individuals.</li>
<li>You are not too small to be a target — attackers use individuals as stepping stones to larger targets, or directly target your financial accounts.</li>
</ul>
`,

  2: `
<h2>Your Password is Your First Line of Defense</h2>
<p>Every digital account you have — email, banking, social media, work systems — is protected by a password. This single piece of text stands between your sensitive information and an attacker. Yet most people treat passwords as an inconvenience rather than a critical security control. They reuse the same password across multiple sites, choose easy-to-guess combinations, and never update them unless forced. This lesson teaches you how to create, manage, and protect passwords effectively — turning your weakest link into a strong defense.</p>

<h3>Why Passwords Fail</h3>
<p>Passwords are constantly under attack through multiple methods that attackers use in combination:</p>
<ul>
<li><strong>Brute force:</strong> Attackers try every possible combination until they guess the right one. A 6-character password using only lowercase letters has 308 million combinations — computers can try all of them in minutes. A 12-character password with mixed characters has 475 quintillion combinations — that could take centuries. Each additional character exponentially increases the time needed to crack.</li>
<li><strong>Dictionary attacks:</strong> Attackers use lists of common passwords and words. "password123" and "qwerty" are cracked instantly. Even "P@ssw0rd" — which looks complex — is in every dictionary because it's such a common substitution pattern. Attackers maintain massive databases of previously breached passwords, and if your password appears in one, it's immediately known.</li>
<li><strong>Credential stuffing:</strong> When a service is breached, attackers try those same email/password combinations on other services. This is devastatingly effective because people reuse passwords. A single breach at one site can compromise dozens of your other accounts. Automated tools can test millions of credential pairs against thousands of sites in hours.</li>
<li><strong>Phishing:</strong> Fake login pages trick you into entering your password voluntarily. These pages look identical to legitimate login screens — the URL might be slightly different, or you might have arrived there through a link in an email. Once you enter your credentials, the attacker captures them.</li>
<li><strong>Social engineering:</strong> Attackers guess passwords based on personal information (pet names, birthdays, favorite teams, children's names). They scrape social media profiles to build dictionaries of likely passwords for specific targets. If your Facebook profile shows you love your dog named "Buddy" and your birthday is March 15, "Buddy0315" is going to be in the attacker's dictionary.</li>
<li><strong>Shoulder surfing:</strong> Someone watches you type your password — at an ATM, in a cafe, or in an office. This low-tech attack is surprisingly effective, especially in crowded public spaces.</li>
<li><strong>Keyloggers:</strong> Malware records your keystrokes, capturing passwords as you type them. Hardware keyloggers (tiny USB devices) can be plugged into computers to capture everything typed. Software keyloggers run invisibly in the background.</li>
</ul>

<h3>The Anatomy of a Strong Password</h3>
<p>A strong password has three characteristics, and understanding the hierarchy is critical:</p>
<ul>
<li><strong>Length:</strong> The single most important factor. Each additional character exponentially increases the time needed to crack. A 12-character password is dramatically stronger than an 8-character one, even if the shorter one has more special characters. Aim for at least 12 characters, ideally 16+. The math is clear: length trumps complexity every time.</li>
<li><strong>Complexity:</strong> A mix of uppercase letters, lowercase letters, numbers, and symbols adds strength. But complexity without length is not enough — "P@ssw0rd" is complex but easily cracked because it's only 8 characters and matches known patterns. Complexity should complement length, not replace it.</li>
<li><strong>Uniqueness:</strong> Every account should have a different password. Reusing passwords means one breach exposes all your accounts. This is non-negotiable. If you remember nothing else from this lesson, remember this: different password for every account.</li>
</ul>

<h3>Passphrases: The Best Password Strategy</h3>
<p>The strongest passwords are actually passphrases — random words strung together. They are long, complex, and memorable because human brains are wired to remember words and sequences better than random characters:</p>
<ul>
<li><strong>Weak:</strong> Tr0ub4dor&3 (complex but short, based on a real word with common substitutions)</li>
<li><strong>Strong:</strong> correct-horse-battery-staple (4 random words, 28 characters, easy to remember)</li>
<li><strong>Strong:</strong> Purple!Elephant$Dances42 (mixed case, numbers, symbols, 25 characters)</li>
<li><strong>Strong:</strong> kora-mango-sahel-fishing (random words from African context, 27 characters, easy to visualize)</li>
</ul>
<p>Passphrases work because length is the most critical factor, and human brains remember word sequences better than random characters. The XKCD method — choosing four or more random words — creates passwords that are both extremely strong and easy to remember. You can make them even stronger by adding a number and symbol.</p>

<h3>Password Managers: Your Secret Weapon</h3>
<p>You cannot remember unique 16-character passwords for every account. You don't have to. A password manager is a secure application that solves the password problem entirely:</p>
<ul>
<li>Generates strong, random passwords for each account — no more choosing weak passwords because you can't remember strong ones.</li>
<li>Stores them encrypted behind one master password — your passwords are protected by military-grade encryption (AES-256).</li>
<li>Auto-fills passwords when you visit websites — no typing, no shoulder surfing risk, no remembering.</li>
<li>Syncs across your devices (phone, computer, tablet) — your passwords are available everywhere you need them.</li>
<li>Alerts you to password breaches — many managers check against databases of compromised credentials.</li>
<li>Securely shares passwords with family or team members — no more texting passwords or writing them on paper.</li>
</ul>
<p>You only need to remember one strong master password. The password manager handles everything else. This is the single most impactful security change you can make. Security researchers unanimously agree: using a password manager is the #1 recommendation for improving personal security.</p>

<p><strong>Recommended password managers:</strong></p>
<ul>
<li><strong>Bitwarden:</strong> Free, open-source, and highly rated. Excellent for individuals and families. The free tier is generous enough for most users. Open-source means the code has been audited by security researchers.</li>
<li><strong>1Password:</strong> Premium service with excellent features. Strong family and team plans. Known for its polished interface and Travel Mode feature that temporarily removes vaults from your device when crossing borders.</li>
<li><strong>Apple Keychain:</strong> Built into Apple devices. Good for Apple-only users but limited cross-platform support.</li>
<li><strong>Google Password Manager:</strong> Built into Chrome and Android. Convenient but tied to Google ecosystem and shares your data with Google's advertising profile.</li>
</ul>

<h3>Multi-Factor Authentication (MFA)</h3>
<p>Passwords alone are not enough. Even strong, unique passwords can be stolen through phishing, data breaches, or malware. Multi-Factor Authentication adds a second verification step, creating a dramatically stronger defense:</p>
<ul>
<li><strong>Something you know:</strong> Your password (knowledge factor).</li>
<li><strong>Something you have:</strong> Your phone (for a code), a hardware security key, or a generated token (possession factor).</li>
<li><strong>Something you are:</strong> Your fingerprint, face, voice, or other biometric (inherence factor).</li>
</ul>
<p>Even if an attacker steals your password, they cannot access your account without the second factor. This simple step blocks 99.9% of automated attacks. Microsoft, Google, and Apple all strongly recommend MFA for all accounts.</p>

<p><strong>MFA methods ranked by security (strongest to weakest):</strong></p>
<ol>
<li><strong>Hardware security keys (YubiKey, Titan Key):</strong> Most secure. Physical devices that must be present for login. They use cryptographic challenges that make them impossible to phish — even if you're on a fake website, the key won't authenticate because the domain doesn't match. Cost: $25-70 for a key that lasts years.</li>
<li><strong>Authenticator apps (Google Authenticator, Authy, Microsoft Authenticator):</strong> Generate time-based codes (TOTP) on your phone. More secure than SMS because they are not vulnerable to SIM swapping. The codes are generated locally on your device, not transmitted over the network. Free and easy to set up.</li>
<li><strong>SMS codes:</strong> Better than nothing, but vulnerable to SIM swapping attacks. An attacker who convinces your mobile provider to transfer your number to a new SIM can intercept all SMS codes. Use only when other options are not available.</li>
<li><strong>Email codes:</strong> Least secure MFA — if your email is compromised, the attacker can intercept the code. Only use as a last resort.</li>
</ol>

<h3>Biometric Authentication</h3>
<p>Biometrics (fingerprint, face recognition, iris scan) are increasingly common on phones and laptops. They offer convenience but have important trade-offs:</p>
<ul>
<li><strong>Advantages:</strong> Cannot be forgotten, difficult to share or steal (your fingerprints are always with you), fast to use (tap your finger instead of typing a PIN), and hard to replicate without sophisticated equipment.</li>
<li><strong>Disadvantages:</strong> Cannot be changed if compromised (you cannot get new fingerprints), potential for spoofing (high-resolution photos can sometimes fool face recognition), privacy concerns about biometric databases, and false positives/negatives depending on sensor quality.</li>
</ul>
<p>Biometrics work best as a replacement for weak passwords, not as the sole authentication method. Combine biometrics with a PIN or password for maximum security. For high-security applications (banking, work systems), always use biometrics combined with another factor.</p>

<h3>What Makes a Strong Master Password</h3>
<p>Your master password protects everything. If it is compromised, every password in your manager is exposed. It must be:</p>
<ul>
<li><strong>Long:</strong> At least 16 characters. Use a passphrase — four or more random words. "sunset-compiler-rhino-fencing" is both strong and memorable.</li>
<li><strong>Unique:</strong> Not used anywhere else, ever. Not for any other account, not for any other password manager, not even as a WiFi password.</li>
<li><strong>Memorable:</strong> You must be able to type it from memory. Practice typing it until you can do it without thinking. Use a memorable pattern — visualize the words, create a story, or use a personal mnemonic.</li>
<li><strong>Never stored digitally (except in the password manager itself):</strong> Don't save it in a text file, email, or note app. If you must write it down, store the paper in a physical safe or safety deposit box.</li>
<li><strong>Changed if compromised:</strong> If you suspect your master password has been exposed, change it immediately. Your password manager will need to re-encrypt all stored passwords, which is a normal operation.</li>
</ul>

<h3>Securing Your Email Account</h3>
<p>Your email account is the master key to your digital life. Every other account can be reset via email. If an attacker compromises your email, they can reset passwords for every other account, intercept password reset emails, and read sensitive communications. Secure it above all else:</p>
<ul>
<li>Use the strongest password you have — this should be your best, longest, most unique password.</li>
<li>Enable MFA with an authenticator app or hardware key — not SMS if avoidable.</li>
<li>Use a unique email address for important accounts (banking, work) versus less important ones (newsletters, promotions). This limits damage if the less-important email is compromised.</li>
<li>Regularly review login activity — most email providers show recent logins. Check for unfamiliar locations or devices.</li>
<li>Review connected apps and revoke access for any you don't recognize or no longer use.</li>
<li>Set up account recovery options — backup email addresses and phone numbers that can help you regain access if locked out.</li>
</ul>

<h3>Common Password Mistakes</h3>
<ul>
<li><strong>Using personal information:</strong> Birthdays, names, addresses, children's names, pet names — these are the first things attackers try. They scrape your social media profiles to build a dictionary of likely passwords.</li>
<li><strong>Writing passwords on sticky notes:</strong> Physical security matters too. A password on a sticky note under your keyboard is about as secure as no password at all.</li>
<li><strong>Sharing passwords verbally:</strong> Use your password manager's sharing feature instead. Speaking a password in public exposes it to anyone listening.</li>
<li><strong>Using "Remember Me" on shared computers:</strong> Never save passwords on computers you don't control — library computers, internet cafes, or shared office machines.</li>
<li><strong>Ignoring password breach alerts:</strong> Services like "Have I Been Pwned" notify you when your credentials appear in a breach. Act immediately — change the password before attackers use it.</li>
<li><strong>Changing passwords on a fixed schedule:</strong> Modern guidance from NIST (the US National Institute of Standards and Technology) says to change passwords only when there is evidence of compromise. Unnecessary rotation leads to weaker passwords (people tend to make minor variations of the same password).</li>
<li><strong>Using the same password with minor variations:</strong> "Password1!", "Password2!", "Password3!" — attackers know this pattern. If one is breached, they'll try variations.</li>
</ul>

<h3>Practical Exercise: Secure Your Accounts</h3>
<ol>
<li>Install a password manager (Bitwarden is free and excellent). Set it up with a strong master passphrase.</li>
<li>Change your email password to a strong passphrase and enable MFA with an authenticator app.</li>
<li>Update your 5 most important accounts (email, banking, social media, work, cloud storage) with unique passwords generated by the password manager.</li>
<li>Check "Have I Been Pwned" (haveibeenpwned.com) to see if any of your credentials have been compromised. Change any compromised passwords immediately.</li>
<li>Enable MFA on every account that supports it, prioritizing email, banking, and social media.</li>
<li>Set up backup recovery options for your most critical accounts.</li>
<li>Share what you've learned with a family member — help them set up a password manager too.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Password length is more important than complexity — aim for 12+ characters, ideally 16+. Length exponentially increases cracking time.</li>
<li>Passphrases (random words) are both strong and memorable. The XKCD method of four random words is the gold standard.</li>
<li>Use a password manager to generate and store unique passwords for every account. This is the single most impactful security change you can make.</li>
<li>Multi-Factor Authentication blocks 99.9% of automated attacks — enable it everywhere possible, prioritizing email and banking.</li>
<li>Hardware security keys are the most secure MFA method; authenticator apps are the best balance of security and convenience for most people.</li>
<li>Secure your email above all else — it is the master key to your digital life. Every other account can be reset via email.</li>
<li>Change passwords only when there is evidence of compromise, not on a fixed schedule. Modern guidance has moved away from forced rotation.</li>
</ul>
`,

  3: `
<h2>The Art of Human Manipulation</h2>
<p>The most sophisticated cybersecurity defenses are useless if a human is tricked into bypassing them. Social engineering is the art of manipulating people into performing actions or divulging confidential information. It exploits human psychology — trust, urgency, fear, curiosity, and helpfulness — rather than technical vulnerabilities. A social engineer doesn't need to crack encryption or exploit software bugs. They simply need to convince you to open a door they couldn't otherwise reach.</p>

<p>Phishing is the most common form of social engineering, but it is far from the only one. Understanding the full spectrum of manipulation tactics helps you recognize and resist them. In Africa, social engineering is particularly effective because of cultural norms around respect for authority, helpfulness to strangers, and trust in official communications. Attackers exploit these cultural values deliberately.</p>

<h3>Types of Phishing</h3>
<ul>
<li><strong>Email Phishing:</strong> Mass emails impersonating trusted organizations — banks, government agencies, telecom companies, tech companies. Typically contain urgent messages about account issues, tax refunds, SIM card updates, or package deliveries. Designed to look legitimate but contain subtle red flags. In East Africa, phishing emails impersonating M-Pesa, Equity Bank, and KRA (Kenya Revenue Authority) are extremely common.</li>
<li><strong>Spear Phishing:</strong> Targeted emails directed at specific individuals. The attacker researches the target — their job, colleagues, interests, recent activities, travel plans — to create highly personalized messages. Much harder to detect than generic phishing. A spear phishing email might reference a recent business meeting, mention colleagues by name, or include details from the target's social media.</li>
<li><strong>Whaling:</strong> Spear phishing targeting senior executives (CEOs, CFOs, board members). These emails often involve urgent financial requests, legal matters, or compliance issues. In Nigeria, BEC (Business Email Compromise) whaling attacks have cost businesses millions of dollars.</li>
<li><strong>Smishing:</strong> Phishing via SMS text messages. Extremely common in Africa due to high mobile phone usage. Common examples include fake delivery notifications from courier services, bank alerts about suspicious transactions, M-Pesa "verification" requests, and two-factor authentication codes.</li>
<li><strong>Vishing:</strong> Phishing via voice calls (phone). Attackers may impersonate bank representatives, Safaricom/Airtel customer service, government officials, or tech support. They use spoofed caller IDs that display legitimate phone numbers, making the calls appear genuine.</li>
<li><strong>Clone Phishing:</strong> Duplicating a legitimate email you recently received, but replacing links or attachments with malicious ones. If you recently received a shipping notification from DHL, the attacker might send an identical-looking email with a different tracking link.</li>
<li><strong>Social Media Phishing:</strong> Direct messages on Facebook, WhatsApp, Instagram, or Twitter/X that appear to come from friends or organizations. Common in Africa where social media usage is high and trust in messages from "friends" is strong.</li>
</ul>

<h3>Anatomy of a Phishing Email</h3>
<p>Learn to identify these red flags — practice scanning for them every time you receive an unexpected email:</p>
<ul>
<li><strong>Urgency:</strong> "Your account will be suspended in 24 hours!" or "Immediate action required!" Urgency bypasses critical thinking. Legitimate organizations give you time to respond. They don't threaten you with immediate consequences.</li>
<li><strong>Fear:</strong> "Unauthorized login detected on your account!" or "Your account has been compromised!" Fear triggers immediate action without thinking. Take a breath and verify before responding.</li>
<li><strong>Too good to be true:</strong> "You've won a KES 500,000 gift card!" or "Congratulations, you've been selected for a special prize!" If it seems too good to be true, it is.</li>
<li><strong>Generic greetings:</strong> "Dear Customer" or "Dear Valued Member" instead of your name. Legitimate companies usually address you by name, especially for account-related communications.</li>
<li><strong>Suspicious sender address:</strong> Check the actual email address, not just the display name. "support@amaz0n.com" is not Amazon. "info@safaricom-secure.co.ke" is not Safaricom. Hover over the sender name to reveal the actual address.</li>
<li><strong>Links that don't match:</strong> Hover over links (don't click) to see the actual URL. If the text says "bank.com" but the URL points to "secure-login.xyz" or a random IP address, it's phishing. On mobile, long-press a link to preview the URL.</li>
<li><strong>Attachments you didn't request:</strong> Never open unexpected attachments, especially .exe, .zip, .docm, or .html files. These often contain malware or phishing content.</li>
<li><strong>Spelling and grammar errors:</strong> While not always present (sophisticated attackers write fluently), many phishing emails contain errors that legitimate companies would not make.</li>
<li><strong>Mismatched branding:</strong> Poor quality logos, incorrect color schemes, or inconsistent formatting compared to the organization's usual communications.</li>
<li><strong>Requests for sensitive information:</strong> Legitimate organizations never ask for your full password, PIN, OTP, or complete credit card details via email. Ever.</li>
</ul>

<h3>The Psychology of Social Engineering</h3>
<p>Attackers exploit specific psychological principles that are hardwired into human behavior. Understanding these helps you recognize when they're being used against you:</p>
<ul>
<li><strong>Authority:</strong> People comply with requests from perceived authority figures. An email "from the CEO" or "from the police" or "from KRA" triggers obedience. We are conditioned from childhood to respect authority, and attackers exploit this relentlessly.</li>
<li><strong>Urgency:</strong> Time pressure eliminates careful thinking. "Act now or lose access" or "This expires in 2 hours" bypasses your normal caution. When you feel rushed, your brain switches to autopilot.</li>
<li><strong>Social proof:</strong> "Your colleague already completed this form" or "Over 10,000 customers have already updated their details" makes you more likely to comply. We look to others for guidance on how to behave, especially in uncertain situations.</li>
<li><strong>Reciprocity:</strong> "I helped you with that project last week — can you help me with this?" or "I sent you a gift, can you fill out this form?" People feel obligated to return favors.</li>
<li><strong>Scarcity:</strong> "Only 2 left in stock!" or "This offer expires in 10 minutes!" or "Limited time: verify now to keep your account." Scarcity triggers fear of missing out (FOMO) and impulsive action.</li>
<li><strong>Fear:</strong> Threats of account closure, legal action, data loss, or financial penalty trigger immediate compliance. Fear is one of the most powerful manipulation tools.</li>
<li><strong>Curiosity:</strong> "Someone shared a photo of you" or "You won't believe what happened" or "Check this urgent document" triggers clicks. Curiosity is a fundamental human drive that attackers exploit.</li>
<li><strong>Liking:</strong> We are more likely to comply with requests from people we like. Attackers build rapport through friendly communication before making their request.</li>
</ul>

<h3>Real-World Social Engineering Scenarios</h3>
<p><strong>Scenario 1: The IT Support Call (East Africa)</strong></p>
<p>You receive a call from "Safaricom Technical Support" saying they've detected suspicious activity on your M-Pesa account. They ask you to verify your identity by providing your ID number and then ask for the OTP that was just sent to your phone. Once they have the OTP, they can access your mobile money account. The call appears to come from Safaricom's official number (spoofed caller ID).</p>
<p><strong>Defense:</strong> Safaricom will never ask for your OTP, PIN, or password over the phone. Hang up and call Safaricom directly using the number from their official website or your SIM card documentation.</p>

<p><strong>Scenario 2: The CEO Email (West Africa)</strong></p>
<p>You receive an email from the CEO asking you to urgently purchase gift cards for a client meeting and send the codes via email. The email address looks slightly different from the real one (ceo@company.co vs ceo@company.com). The email emphasizes urgency and mentions confidentiality.</p>
<p><strong>Defense:</strong> Verify unusual requests through a different communication channel — walk to the CEO's office, call them on their known number, or send a separate email asking for confirmation. Never process financial requests based solely on email.</p>

<p><strong>Scenario 3: The Fake Wi-Fi (Nairobi)</strong></p>
<p>At a Nairobi coffee shop, you see two Wi-Fi networks: "JavaHouse_WiFi" and "JavaHouse_Free_WiFi." The second is a fake network set up by an attacker to intercept your traffic. Once connected, the attacker can see everything you do online — every website, every login, every message.</p>
<p><strong>Defense:</strong> Ask staff for the exact network name. Use a VPN on public Wi-Fi. Avoid accessing sensitive accounts (banking, email) on public networks. If you must use public Wi-Fi, always use a VPN.</p>

<p><strong>Scenario 4: The WhatsApp Scam (Nigeria)</strong></p>
<p>You receive a WhatsApp message from a number claiming to be your cousin. They say they've lost their phone and are using a friend's device. They need you to send money urgently via mobile money for an emergency. The profile picture and name match your cousin. Later, you discover your cousin's WhatsApp was hacked.</p>
<p><strong>Defense:</strong> Verify through a voice call to their known number. Ask a question only they would know. Never send money based solely on a text message, even from someone you know.</p>

<h3>Defending Against Phishing</h3>
<ul>
<li><strong>Verify the sender:</strong> Check the actual email address, not just the display name. Hover over the sender name to reveal the full address.</li>
<li><strong>Hover before clicking:</strong> Preview links to verify they point to legitimate websites. On mobile, long-press to preview.</li>
<li><strong>Don't act on urgency:</strong> When an email demands immediate action, pause. Take a breath. Count to ten. Verify through another channel. Legitimate organizations give you time.</li>
<li><strong>Use email filters:</strong> Enable spam filters and phishing detection in your email client. Gmail, Outlook, and Apple Mail all have built-in phishing detection.</li>
<li><strong>Report phishing:</strong> Most email clients have a "Report Phishing" button. Use it — it helps protect others and improves the filter for everyone.</li>
<li><strong>Use MFA:</strong> Even if your password is stolen, MFA blocks account access. This is why MFA is so critical.</li>
<li><strong>Keep software updated:</strong> Updates patch vulnerabilities that phishing emails exploit. Enable automatic updates.</li>
<li><strong>Be skeptical of unsolicited contact:</strong> Whether email, phone, text, or social media message — treat unexpected contact with suspicion, even if it appears legitimate.</li>
</ul>

<h3>Verification Techniques</h3>
<p>When in doubt, always verify through a separate, trusted channel:</p>
<ul>
<li><strong>Phone call:</strong> Call the organization using the number from their official website, not the number in the suspicious communication. If it's about your bank, use the number on the back of your card.</li>
<li><strong>Direct website visit:</strong> Type the URL directly into your browser instead of clicking links in emails. Use bookmarks for frequently visited sites like banking.</li>
<li><strong>In-person verification:</strong> For workplace requests involving money or data, ask the person in person or via a known phone number. A quick walk to someone's office is worth preventing a major financial loss.</li>
<li><strong>Cross-reference:</strong> Check if the request matches recent events or known patterns. Does your bank typically send emails about account verification? Does your CEO typically ask for gift card purchases?</li>
<li><strong>Second opinion:</strong> Ask a trusted colleague, friend, or family member if the communication seems legitimate. A fresh perspective can catch things you missed.</li>
</ul>

<h3>What to Do If You Fall for a Phishing Attack</h3>
<p>Even security professionals sometimes fall for phishing. What matters is your response. If you clicked a malicious link or provided credentials:</p>
<ol>
<li><strong>Change passwords immediately:</strong> Start with the compromised account, then any account using the same password. Do this from a clean, trusted device — not the one you used when phished.</li>
<li><strong>Enable MFA:</strong> If not already enabled, do it now on all compromised accounts. If already enabled, check that it hasn't been tampered with.</li>
<li><strong>Run antivirus scans:</strong> Check for malware installation. Use both your primary antivirus and a second-opinion scanner like Malwarebytes.</li>
<li><strong>Monitor accounts:</strong> Watch for unauthorized activity on financial and email accounts for the next several weeks. Set up transaction alerts.</li>
<li><strong>Report it:</strong> Inform your IT department (for work accounts), your bank (for financial accounts), and relevant authorities. In Kenya, report to the DCI (Directorate of Criminal Investigations) cybercrime unit. In Nigeria, report to the EFCC.</li>
<li><strong>Freeze credit:</strong> If you provided financial information or ID numbers, contact credit bureaus to place a fraud alert. In Kenya, check with the Credit Reference Bureau. In Nigeria, contact CRC Credit Bureau.</li>
<li><strong>Alert contacts:</strong> If your email was compromised, warn your contacts that they may receive phishing emails from your account. Your compromised account could be used to phish your friends and family.</li>
</ol>

<h3>Practical Exercise: Phishing Identification</h3>
<p>Review these scenarios and determine which are phishing indicators:</p>
<ol>
<li>SMS from your bank asking you to verify your account by clicking a link.</li>
<li>Newsletter from a service you subscribed to, with an unsubscribe link.</li>
<li>Phone call from "Safaricom Support" asking for your M-Pesa PIN to resolve an issue.</li>
<li>WhatsApp message from your "boss" asking you to buy airtime and send the codes.</li>
<li>Email from your colleague with a subject line matching your recent project, containing a document attachment.</li>
<li>Email from KRA saying you owe additional taxes and must pay immediately via mobile money.</li>
</ol>
<p><strong>Answers:</strong> #1, #3, #4, and #6 are phishing indicators. #2 is likely legitimate (you subscribed). #5 could be legitimate or spear phishing — verify the sender's email address and the attachment before opening.</p>

<h3>Building a Security-First Mindset</h3>
<p>The best defense against social engineering is a security-first mindset — a habitual way of approaching digital interactions:</p>
<ul>
<li><strong>Trust but verify:</strong> Even if something appears legitimate, take a moment to verify. A 30-second phone call can prevent a devastating loss.</li>
<li><strong>Question urgency:</strong> Legitimate organizations give you time to respond. If someone is pressuring you to act immediately, that's a red flag.</li>
<li><strong>Be skeptical of unsolicited contact:</strong> Whether email, phone, text, or social media message, treat unexpected contact with suspicion. You didn't initiate this interaction — that alone should raise your guard.</li>
<li><strong>Report suspicious activity:</strong> Your report may prevent others from being victimized. Most organizations and authorities have channels for reporting phishing attempts.</li>
<li><strong>Practice regularly:</strong> Like any skill, recognizing phishing improves with practice. Take phishing awareness tests offered by security companies. The more you practice, the faster you'll spot red flags.</li>
<li><strong>Stay humble:</strong> Anyone can fall for a well-crafted phishing attempt. Don't assume you're too smart to be tricked. Maintain your defenses regardless of your confidence level.</li>
</ul>

<h3>Key Takeaways</h3>
<ul>
<li>Social engineering exploits human psychology, not technical vulnerabilities — it targets trust, urgency, fear, authority, and curiosity.</li>
<li>Phishing comes in many forms: email, spear phishing, SMS (smishing), voice (vishing), clone phishing, and social media messages. Each requires different awareness.</li>
<li>Red flags include urgency, fear, generic greetings, suspicious sender addresses, links that don't match displayed text, and requests for sensitive information.</li>
<li>Psychological triggers include authority, urgency, social proof, reciprocity, scarcity, fear, curiosity, and liking. Recognizing these triggers helps you resist them.</li>
<li>Always verify unusual requests through a separate, trusted communication channel. A quick phone call or in-person check can prevent major losses.</li>
<li>If you fall for phishing: change passwords immediately, enable MFA, run antivirus scans, monitor accounts, and report the incident to relevant authorities.</li>
<li>A security-first mindset — trust but verify, question urgency, be skeptical of unsolicited contact — is your strongest and most sustainable defense.</li>
</ul>
`,

  4: `
<h2>Staying Safe on the Open Internet</h2>
<p>The internet is a public space — and like any public space, it requires awareness and caution. Every time you connect to the internet, your data travels through networks that may be monitored, intercepted, or compromised. From your home router to your internet service provider, from undersea cables to the destination server, there are multiple points where your data could potentially be intercepted. This lesson teaches you how to browse safely, use Wi-Fi securely, and protect your data in transit.</p>

<h3>How Internet Connections Work</h3>
<p>When you visit a website, your device sends a request through your internet service provider (ISP) to the website's server. The server responds with the website content, which travels back through the same path. At every point along this path — your router, ISP, any intermediate networks, and the destination server — your data could potentially be intercepted.</p>

<p>This is not theoretical. ISPs in many countries can and do monitor browsing activity. In some African countries, ISPs are legally required to retain browsing logs for months or years. Public Wi-Fi networks are particularly vulnerable because anyone on the same network can potentially intercept traffic. And governments may mandate surveillance capabilities at the ISP level, meaning your browsing history could be accessed by authorities without your knowledge.</p>

<p>Understanding this flow helps you make better security decisions. When you know where your data travels and who can see it, you can take appropriate steps to protect it.</p>

<h3>HTTPS: The Foundation of Secure Browsing</h3>
<p>HTTPS (HTTP Secure) encrypts the connection between your browser and the website you're visiting. This prevents eavesdropping and tampering. Think of it as sending a letter in a sealed envelope instead of on a postcard — anyone who intercepts it can see that you're communicating, but cannot read the content.</p>
<p>Look for these indicators of a secure connection:</p>
<ul>
<li><strong>Padlock icon:</strong> In the address bar, indicating the connection is encrypted. Click it to view the site's security certificate.</li>
<li><strong>https://</strong> at the start of the URL, not http://. The "s" stands for "secure."</li>
<li><strong>Valid certificate:</strong> Click the padlock to verify the certificate is issued to the organization you expect. A legitimate bank's certificate should be issued to the bank, not to a random company.</li>
<li><strong>Green address bar:</strong> Some browsers highlight HTTPS sites in green, though this practice has become less common.</li>
</ul>
<p>Modern browsers warn you about HTTP sites ("Not Secure"). Never enter passwords, personal information, or financial details on HTTP sites. Most legitimate websites now use HTTPS by default, but some older or malicious sites may not. If you see a "Not Secure" warning, treat the site with extreme caution.</p>

<p>HTTPS protects against several attacks: eavesdropping (someone reading your data), tampering (someone modifying data in transit), and impersonation (someone pretending to be the website you're trying to reach). Without HTTPS, all three are possible on any network between you and the server.</p>

<h3>Browser Security Settings</h3>
<p>Your browser is your window to the internet — configure it securely. Most browsers have security settings buried in menus, but taking 10 minutes to configure them can prevent major problems:</p>
<ul>
<li><strong>Keep your browser updated:</strong> Updates patch security vulnerabilities. Enable automatic updates. An outdated browser is a vulnerable browser — attackers actively target known flaws in old versions.</li>
<li><strong>Review privacy settings:</strong> Limit tracking cookies, disable third-party cookies (which are used primarily for advertising tracking), and enable "Do Not Track" requests. While not all sites honor this preference, it reduces your tracking footprint.</li>
<li><strong>Disable auto-fill for sensitive data:</strong> While convenient, auto-filling credit card numbers on compromised sites can lead to fraud. Let your password manager handle password auto-fill instead.</li>
<li><strong>Use secure DNS:</strong> Consider using Cloudflare (1.1.1.1), Google (8.8.8.8), or Quad9 (9.9.9.9) DNS for better privacy and security. These resolvers often block known malicious domains and are faster than many ISP-provided DNS servers.</li>
<li><strong>Clear browsing data regularly:</strong> Cookies, cache, and history can reveal your activity. Clear them periodically, especially on shared devices. Set your browser to clear data on exit if possible.</li>
<li><strong>Enable pop-up blocking:</strong> Pop-ups are frequently used for advertising and phishing. Enable your browser's built-in pop-up blocker.</li>
<li><strong>Disable JavaScript on untrusted sites:</strong> While this is an advanced technique, tools like NoScript allow you to control which sites can run JavaScript — a common attack vector.</li>
</ul>

<h3>Browser Extensions: Help or Hindrance?</h3>
<p>Browser extensions can enhance security but also create vulnerabilities. Every extension you install has access to everything you do in your browser — every page you visit, every form you fill out, every password you type:</p>
<ul>
<li><strong>Beneficial extensions:</strong>
<ul>
<li><strong>uBlock Origin:</strong> Blocks ads, trackers, and malicious domains. Lightweight and highly effective. One of the most important security extensions you can install.</li>
<li><strong>Privacy Badger:</strong> Developed by the Electronic Frontier Foundation, it learns which domains track you and blocks them automatically.</li>
<li><strong>HTTPS Everywhere:</strong> Automatically upgrades HTTP connections to HTTPS when available. (Note: Modern browsers are building this functionality in natively.)</li>
</ul>
</li>
<li><strong>Risky extensions:</strong> Any extension that requires broad permissions ("Read and change all your data on websites") can access everything you do online. Only install extensions from reputable sources with good reviews and a large user base. A malicious extension with these permissions can steal passwords, capture banking details, and monitor all your browsing.</li>
<li><strong>Extension hygiene:</strong> Regularly review and remove extensions you no longer use. Each extension is a potential attack surface and a potential data leak. Check your browser's extension list monthly.</li>
</ul>

<h3>VPN: Virtual Private Network</h3>
<p>A VPN creates an encrypted tunnel between your device and a VPN server, hiding your traffic from your ISP and local network observers:</p>
<ul>
<li><strong>What a VPN does:</strong>
<ul>
<li>Encrypts your traffic — even if intercepted, it's unreadable without the encryption key.</li>
<li>Hides your IP address from websites — they see the VPN server's IP, not yours.</li>
<li>Prevents ISP monitoring — your ISP can see that you're using a VPN, but not what you're doing on it.</li>
<li>Protects you on public Wi-Fi — even on compromised networks, your traffic remains encrypted.</li>
<li>Can bypass geo-restrictions — access content that's blocked in your region.</li>
</ul>
</li>
<li><strong>What a VPN doesn't do:</strong>
<ul>
<li>Make you anonymous — the VPN provider can see your traffic (choose a trusted provider).</li>
<li>Protect you from malware — a VPN doesn't block viruses or phishing.</li>
<li>Prevent tracking by logged-in services — Google, Facebook, and others track you regardless of VPN use because you're logged into their accounts.</li>
</ul>
</li>
<li><strong>Choosing a VPN:</strong>
<ul>
<li>Look for a verified no-logs policy (independently audited, not just claimed).</li>
<li>Strong encryption (WireGuard or OpenVPN protocols).</li>
<li>Servers in multiple countries for flexibility.</li>
<li>Transparent ownership and jurisdiction.</li>
<li>Avoid free VPNs — they often sell your data to fund their service. If you're not paying for the product, you are the product.</li>
</ul>
</li>
</ul>
<p><strong>When to use a VPN:</strong> Always on public Wi-Fi, when you want to hide browsing from your ISP, when working remotely on sensitive materials, and when accessing services that may be blocked in your network environment.</p>

<h3>Public Wi-Fi: The Risky Convenience</h3>
<p>Public Wi-Fi (cafés, airports, hotels, libraries, matatu stages) is convenient but inherently risky. The fundamental problem is that you cannot verify who controls the network or who else is connected to it:</p>
<ul>
<li><strong>Evil twin attacks:</strong> Attackers create fake Wi-Fi access points with names similar to legitimate ones — "Hotel_WiFi" vs "Hotel_Guest_WiFi." Your device connects to the attacker's network, and they intercept all your traffic. This is trivially easy to set up with off-the-shelf hardware.</li>
<li><strong>Packet sniffing:</strong> Other users on the same network can potentially capture unencrypted traffic using simple tools. On an open network, anyone with basic technical knowledge can see what others are doing online.</li>
<li><strong>Man-in-the-middle:</strong> Attackers position themselves between you and the access point, intercepting and potentially modifying your traffic. They can redirect you to fake websites, inject malware, or capture login credentials.</li>
<li><strong>Captive portal attacks:</strong> Some attackers set up fake login pages that appear when you connect to public Wi-Fi, tricking you into entering email and password credentials "to access the internet."</li>
</ul>
<p><strong>Protection on public Wi-Fi:</strong></p>
<ul>
<li>Use a VPN — this is the single most effective protection. Encrypt your traffic before connecting.</li>
<li>Verify the exact network name with staff. Don't just connect to the one that looks right.</li>
<li>Avoid accessing sensitive accounts (banking, email with financial data) on public Wi-Fi.</li>
<li>Ensure HTTPS for all websites you visit. Look for the padlock icon.</li>
<li>Turn off auto-connect to open networks — your phone might connect to a malicious network without your knowledge.</li>
<li>Disable file sharing, AirDrop, and Bluetooth when not in use.</li>
<li>Forget the network after use so your device doesn't auto-reconnect in the future.</li>
</ul>

<h3>Mobile Device Security</h3>
<p>Smartphones are powerful computers that also happen to make calls. They contain your most personal data — messages, photos, contacts, financial apps, and location history. They need the same security attention as laptops:</p>
<ul>
<li><strong>Keep your OS updated:</strong> Mobile operating systems receive security updates — install them promptly. These updates patch vulnerabilities that attackers actively exploit. Delaying updates leaves known vulnerabilities unpatched.</li>
<li><strong>Lock your device:</strong> Use a strong PIN (6+ digits), biometric, or passphrase. Never leave your device unlocked. Enable auto-lock after 30-60 seconds of inactivity.</li>
<li><strong>Review app permissions:</strong> Check what each app can access (camera, microphone, location, contacts, SMS). Revert or revoke permissions that seem excessive. A flashlight app doesn't need your contacts. A game doesn't need your location.</li>
<li><strong>Download only from official stores:</strong> Google Play and Apple App Store have security checks (though not perfect). Sideloading apps from unknown sources dramatically increases your risk.</li>
<li><strong>Enable remote wipe:</strong> If your phone is stolen, you can remotely erase its data. Enable Find My iPhone (iOS) or Find My Device (Android) now — before you need it.</li>
<li><strong>Back up your data:</strong> Regular backups protect against loss, theft, or ransomware. Use both cloud backup (iCloud, Google Backup) and local backup to an external drive.</li>
<li><strong>Enable encryption:</strong> Most modern phones encrypt storage by default, but verify this is enabled. Encryption ensures that even if someone physically accesses your phone, they cannot read your data without the PIN/password.</li>
</ul>

<h3>Home Network Security</h3>
<p>Your home network is your digital perimeter — secure it. Many home networks are configured with default settings that provide minimal security:</p>
<ul>
<li><strong>Change default router credentials:</strong> Default usernames and passwords (admin/admin, admin/password) are publicly known and listed on manufacturer websites. Change them immediately when setting up your router.</li>
<li><strong>Use WPA3 encryption:</strong> The latest Wi-Fi encryption standard. If your router doesn't support WPA3, use WPA2 at minimum. Never use WEP (easily cracked in minutes) or open networks.</li>
<li><strong>Create a guest network:</strong> Give visitors and IoT devices (smart TVs, cameras, smart speakers) access to a separate network that cannot reach your main devices. This contains potential compromises.</li>
<li><strong>Update router firmware:</strong> Routers receive security patches — check for updates quarterly. Many router vulnerabilities remain unpatched because users never check for updates.</li>
<li><strong>Disable WPS (Wi-Fi Protected Setup):</strong> WPS has known vulnerabilities that allow attackers to brute-force your Wi-Fi password. Use a strong password instead.</li>
<li><strong>Consider a firewall:</strong> Hardware firewalls add an extra layer of protection for your home network. Many modern routers include basic firewall features.</li>
<li><strong>Change the default SSID:</strong> Your network name (SSID) shouldn't reveal your router model, address, or personal information. "Linksys_E4500_47_Nairobi" tells attackers exactly what hardware you're running and where you live.</li>
<li><strong>Disable remote management:</strong> Most routers allow remote administration — disable it. Only manage your router from within your home network.</li>
</ul>

<h3>Protecting Your Data in Transit</h3>
<p>Data moves through many hands between your device and its destination. Each communication channel has different security properties:</p>
<ul>
<li><strong>Email:</strong> Standard email is not encrypted in transit — it travels as plain text through multiple servers. Use end-to-end encrypted email (ProtonMail, Tutanota) for sensitive communications. At minimum, use an email provider that encrypts in transit (TLS) and at rest.</li>
<li><strong>Messaging:</strong> Use end-to-end encrypted messaging apps (Signal, WhatsApp) for private conversations. Signal is the gold standard — it's open-source, independently audited, and collects no metadata. WhatsApp is also end-to-end encrypted but collects metadata (who you talked to, when, for how long).</li>
<li><strong>File transfers:</strong> Use encrypted file transfer services or encrypt files before sending. Regular email attachments are not encrypted. For sensitive files, use services like Tresorit Send or encrypt with a password before attaching.</li>
<li><strong>Cloud storage:</strong> Use services with end-to-end encryption (Tresorit, Sync.com) for sensitive files. Major providers (Google Drive, Dropbox) encrypt in transit and at rest but can access your files — they hold the encryption keys.</li>
</ul>

<h3>Recognizing Man-in-the-Middle Attacks</h3>
<p>Signs that your connection may be compromised:</p>
<ul>
<li>Browser warnings about invalid certificates — your browser is telling you the site's identity cannot be verified.</li>
<li>Unexpected redirects to unfamiliar websites — you typed one URL but ended up somewhere else.</li>
<li>Slow or unusual network performance — an attacker intercepting traffic adds latency.</li>
<li>Pop-ups or ads appearing on websites that normally don't have them — injected by an attacker.</li>
<li>Different login pages than usual for familiar services — the attacker is capturing your credentials.</li>
<li>SSL/TLS warnings that you cannot dismiss — modern browsers make it hard to ignore certificate warnings for a reason.</li>
</ul>
<p>If you notice these signs, disconnect from the network immediately, clear your browser cache, and change passwords from a secure connection. Don't continue browsing on a potentially compromised network.</p>

<h3>Practical Exercise: Secure Your Browsing</h3>
<ol>
<li>Check your browser's security settings and enable maximum privacy protections. Take 10 minutes to explore the settings menu.</li>
<li>Install uBlock Origin to block ads and trackers. It's free and available for all major browsers.</li>
<li>Review and remove unnecessary browser extensions. Keep only what you actively use and trust.</li>
<li>Set up a VPN for use on public Wi-Fi networks. Research providers and choose one with a verified no-logs policy.</li>
<li>Audit your home network: change default router credentials, enable WPA3/WPA2, create a guest network, and check for firmware updates.</li>
<li>Switch your DNS to a privacy-respecting resolver (1.1.1.1 or 9.9.9.9).</li>
<li>Review your mobile device settings: update the OS, check app permissions, enable remote wipe, and verify encryption is active.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Always use HTTPS — never enter sensitive information on HTTP sites. The padlock icon is your first checkpoint.</li>
<li>Keep your browser updated and configure privacy settings for maximum protection. Ten minutes of configuration prevents hours of recovery.</li>
<li>VPNs encrypt your traffic and hide your activity from your ISP — use one on public Wi-Fi always, and consider using one at home too.</li>
<li>Public Wi-Fi is inherently risky — use a VPN, verify network names with staff, avoid sensitive accounts, and forget networks after use.</li>
<li>Secure your home network: change default credentials, use WPA3/WPA2, create a guest network for visitors and IoT devices, and update firmware regularly.</li>
<li>Use end-to-end encrypted messaging (Signal) and email (ProtonMail) for sensitive communications.</li>
<li>Mobile devices need the same security attention as computers: updates, strong locks, app permissions, backups, and remote wipe capability.</li>
</ul>
`,

  5: `
<h2>Defending Your Devices from Malicious Software</h2>
<p>Malware — short for malicious software — is any software designed to harm, exploit, or compromise your computer, phone, or network. It comes in many forms, each with different methods of infection, damage, and propagation. Understanding malware types and how to protect against them is essential for every computer user. In Africa, where many users run older devices with outdated software, malware threats are particularly dangerous because known vulnerabilities may remain unpatched for years.</p>

<h3>Types of Malware</h3>
<ul>
<li><strong>Virus:</strong> Attaches to legitimate files and spreads when the file is executed. Can corrupt files, slow performance, and spread to other devices through shared files, USB drives, or network connections. Requires a host file to propagate — unlike worms, viruses cannot spread on their own. Common infection vectors include email attachments, downloaded software, and infected USB drives shared in offices and schools.</li>
<li><strong>Worm:</strong> Self-replicating malware that spreads across networks without user interaction. Once it finds a vulnerability, it copies itself to other systems automatically. Can consume bandwidth, delete files, and create backdoors for further attacks. The WannaCry worm in 2017 affected 200,000+ computers in 150 countries, including hospitals in the UK and telecommunications companies across Africa. It spread by exploiting a Windows vulnerability for which a patch had been available for two months.</li>
<li><strong>Trojan Horse:</strong> Disguised as legitimate software. You download what appears to be a useful program — a free game, a cracked application, a document converter — but it contains hidden malicious code. Trojans can create backdoors, steal data, install other malware, or give attackers remote control of your system. In Africa, trojans disguised as mobile money calculators, government forms, and popular apps are common distribution methods.</li>
<li><strong>Ransomware:</strong> One of the most feared forms of malware. Encrypts your files and demands payment (usually in Bitcoin or other cryptocurrency) for the decryption key. Can be delivered via phishing emails, compromised websites, or remote desktop vulnerabilities. Some variants also steal data before encrypting it (double extortion) — threatening to publish your sensitive data if you refuse to pay. The impact on African healthcare has been devastating, with hospitals forced to turn away patients during ransomware attacks.</li>
<li><strong>Spyware:</strong> Secretly monitors your activity — keystrokes, browsing habits, files accessed, camera and microphone feeds, and location data. Can capture passwords, financial information, and personal conversations. Commercial spyware (like Pegasus) has been used against journalists, activists, and politicians in several African countries.</li>
<li><strong>Adware:</strong> Displays unwanted advertisements, often in pop-ups or browser redirects. While less harmful than other malware, it degrades performance, consumes bandwidth, and may track browsing habits to serve targeted ads. Some adware also installs additional unwanted software.</li>
<li><strong>Rootkits:</strong> Deeply embedded malware that hides its presence and the presence of other malware. Can modify system files, registry entries, and even BIOS/firmware to maintain persistence. Rootkits are extremely difficult to detect and remove — often the only reliable solution is a complete system rebuild.</li>
<li><strong>Fileless Malware:</strong> Operates entirely in memory, leaving no files on disk. Much harder to detect because traditional antivirus scans look for malicious files. It exploits legitimate system tools (PowerShell, Windows Management Instrumentation) to execute, making it appear like normal system activity.</li>
<li><strong>Keyloggers:</strong> Record every keystroke, capturing passwords, credit card numbers, chat messages, and emails. Can be hardware devices (tiny USB dongles plugged between keyboard and computer) or software running invisibly in the background.</li>
<li><strong>Mobile Malware:</strong> Specifically designed for smartphones and tablets. Includes SMS trojans (send premium-rate messages), banking trojans (overlay fake login screens on banking apps), and spyware that monitors calls, messages, and location.</li>
</ul>

<h3>How Malware Spreads</h3>
<ul>
<li><strong>Phishing emails:</strong> The #1 distribution method. Malicious attachments (PDFs, Word documents with macros, ZIP files) or links to compromised websites. In Africa, phishing emails impersonating mobile money providers, banks, and government agencies are the most common delivery mechanism.</li>
<li><strong>Compromised websites:</strong> Drive-by downloads that infect your device when you visit a compromised site. You don't need to download anything — simply visiting the page triggers the exploit. This is why keeping your browser updated is critical.</li>
<li><strong>Infected USB drives:</strong> Connecting an infected USB can auto-run malware. USB drives are commonly shared in African offices and schools, making this a significant vector. Always scan USB drives before opening files.</li>
<li><strong>Software downloads:</strong> Downloading from unofficial sources often includes bundled malware. "Free" software, cracked applications, and key generators are frequent carriers.</li>
<li><strong>Outdated software:</strong> Unpatched vulnerabilities are actively exploited. If you haven't updated your operating system, browser, or applications, you're running software with known holes that attackers can walk through.</li>
<li><strong>Peer-to-peer networks:</strong> File-sharing networks (torrents) often distribute infected files disguised as movies, software, or documents.</li>
<li><strong>Malvertising:</strong> Malicious advertisements on legitimate websites that redirect or download malware. You can get infected just by viewing a compromised ad — no clicking required.</li>
<li><strong>Social media:</strong> Infected links shared through social media posts, messages, and comments. "Check out this video!" or "Is this you in this photo?" messages often lead to malware.</li>
</ul>

<h3>Ransomware Deep Dive</h3>
<p>Ransomware deserves special attention because of its devastating impact on individuals and organizations:</p>
<ul>
<li><strong>How it works:</strong> A phishing email contains a malicious attachment or link. Once executed, the ransomware scans for accessible files — documents, photos, videos, databases, backups, connected drives — and encrypts them all. A ransom note appears demanding cryptocurrency payment (typically $500-$50,000 for individuals, $100,000+ for businesses) for the decryption key.</li>
<li><strong>Impact on businesses:</strong> Average downtime is 21 days. Average ransom is $1.5 million for businesses. 60% of small businesses close within 6 months of a ransomware attack. The total cost — including downtime, recovery, and reputation damage — often exceeds the ransom itself.</li>
<li><strong>Impact on individuals:</strong> Loss of irreplaceable photos, documents, and personal data. Family albums, years of work, tax records — all gone. Paying the ransom does not guarantee recovery (some victims pay and still don't get their data back). It also funds criminal operations and encourages future attacks.</li>
<li><strong>African context:</strong> Ransomware attacks on African organizations increased 25% in 2023. Healthcare, education, and financial services are primary targets. Many African organizations lack offline backups, making them more likely to pay.</li>
</ul>

<p><strong>Ransomware prevention:</strong></p>
<ul>
<li>Keep all software updated — ransomware often exploits known vulnerabilities with available patches.</li>
<li>Never open suspicious attachments or click unknown links — this is the primary delivery method.</li>
<li>Maintain offline backups (backups not connected to your network). The 3-2-1 rule: 3 copies of important data, on 2 different media types, with 1 copy offsite.</li>
<li>Use email filtering to block malicious attachments before they reach your inbox.</li>
<li>Disable macros in Office documents by default — macros are a common ransomware delivery mechanism.</li>
<li>Restrict user permissions — don't run as administrator for daily tasks. Limited accounts limit damage.</li>
<li>Segment your network — if one device is infected, segmentation prevents the ransomware from spreading to all devices.</li>
</ul>

<h3>Antivirus and Anti-Malware: Your Digital Immune System</h3>
<p>Antivirus software detects, prevents, and removes malware using several detection methods:</p>
<ul>
<li><strong>Signature-based detection:</strong> Compares files against a database of known malware signatures (unique identifiers for each piece of malware). Effective against known threats but not new or modified ones. This is why regular updates are essential — new signatures are added daily.</li>
<li><strong>Behavioral analysis:</strong> Monitors program behavior for suspicious activity — encrypting files rapidly, accessing sensitive data, modifying system settings, or communicating with known malicious servers. Effective against new and unknown threats because it looks at what the software does, not what it is.</li>
<li><strong>Sandboxing:</strong> Runs suspicious files in an isolated environment (a virtual machine) to observe behavior before allowing them to run on your system. If the file behaves maliciously in the sandbox, it's blocked.</li>
<li><strong>Machine learning:</strong> Uses AI to identify malware based on patterns and characteristics, even if the specific malware has never been seen before.</li>
</ul>

<p><strong>Recommended protection:</strong></p>
<ul>
<li><strong>Windows:</strong> Windows Defender (built-in) is excellent for most users. It's free, lightweight, and continuously improved by Microsoft. Add Malwarebytes for periodic scanning — it catches things Defender might miss.</li>
<li><strong>Mac:</strong> XProtect (built-in) plus careful browsing habits. Macs are not immune to malware despite popular belief. Mac malware is increasing as Mac market share grows.</li>
<li><strong>Android:</strong> Google Play Protect (built-in) plus downloading only from Google Play Store. Review app permissions carefully. Consider a reputable mobile security app.</li>
<li><strong>iOS:</strong> App Store review process provides strong protection. Be cautious with profile installations, enterprise apps, and jailbreaking (which removes built-in security protections).</li>
</ul>

<h3>Safe Software Practices</h3>
<ul>
<li><strong>Download from official sources:</strong> Only download software from developer websites or official app stores. If a site offers "free" versions of paid software, it almost certainly contains malware.</li>
<li><strong>Verify downloads:</strong> Check file hashes when available. A hash is a unique digital fingerprint that verifies the file has not been tampered with. If the hash on the download page doesn't match the hash of the downloaded file, don't install it.</li>
<li><strong>Read installation prompts carefully:</strong> Many malware infections come bundled with "free" software. Uncheck any pre-selected additional software during installation. Read each screen — don't just click "Next" repeatedly.</li>
<li><strong>Keep software updated:</strong> Enable automatic updates for your operating system, browser, and applications. Updates patch security vulnerabilities that attackers actively exploit.</li>
<li><strong>Uninstall unused software:</strong> Old software may have unpatched vulnerabilities. If you don't use it, remove it.</li>
<li><strong>Use standard accounts:</strong> Don't run your daily computer as an administrator. Standard accounts limit what malware can do if it infects your system.</li>
</ul>

<h3>Recognizing Infection Signs</h3>
<p>Your device may be infected if you notice:</p>
<ul>
<li>Unusually slow performance or frequent crashes — malware consumes resources.</li>
<li>Pop-up advertisements appearing constantly — adware infection.</li>
<li>Browser homepage or search engine changing without your consent — browser hijacker.</li>
<li>Unknown programs running at startup — trojan or backdoor installation.</li>
<li>Unusual network activity (data being sent/received when you're not using the internet) — spyware or botnet activity.</li>
<li>Friends receiving messages from your accounts that you didn't send — your account has been compromised.</li>
<li>Files being encrypted or renamed with strange extensions — ransomware.</li>
<li>Antivirus being disabled without your action — malware trying to hide itself.</li>
<li>Hard drive filling up rapidly — some malware generates junk files or mines cryptocurrency.</li>
<li>Fan running constantly — malware using your CPU for processing.</li>
</ul>

<h3>What to Do If Infected</h3>
<ol>
<li><strong>Disconnect from the internet:</strong> Immediately. This prevents the malware from communicating with command servers, spreading to other devices, or exfiltrating your data. Unplug the Ethernet cable or turn off Wi-Fi.</li>
<li><strong>Boot into Safe Mode:</strong> Safe Mode loads only essential drivers, limiting malware's ability to run. On Windows, hold Shift while clicking Restart, then select Safe Mode. On Mac, hold Shift during startup.</li>
<li><strong>Run a full antivirus scan:</strong> Use your antivirus software to scan and remove the malware. A full scan (not quick scan) checks every file on your system.</li>
<li><strong>Use a second-opinion scanner:</strong> Malwarebytes or another anti-malware tool can catch what your primary antivirus missed. Different products use different detection methods.</li>
<li><strong>Change passwords:</strong> If spyware or keyloggers may have captured credentials, change them from a clean device — not the infected one. Start with email, then banking, then other critical accounts.</li>
<li><strong>Restore from backup:</strong> If ransomware encrypted your files, restore from an offline backup (one that wasn't connected when the infection occurred). Do not pay the ransom — it funds criminal operations and does not guarantee recovery. Studies show that 80% of ransomware victims who pay are targeted again.</li>
<li><strong>Report the incident:</strong> Notify your IT department (work accounts), financial institutions (if financial data was compromised), and relevant authorities. In Kenya, report to the DCI cybercrime unit. In Nigeria, report to the EFCC.</li>
<li><strong>Update and patch:</strong> Once cleaned, update your operating system and all software to patch the vulnerability that was exploited.</li>
</ol>

<h3>Mobile Malware</h3>
<p>Mobile devices face unique malware threats that traditional antivirus may not catch:</p>
<ul>
<li><strong>SMS trojans:</strong> Send premium-rate SMS messages without your knowledge, running up charges on your phone bill. Some send messages to premium numbers that cost you money per message.</li>
<li><strong>Banking trojans:</strong> Overlay fake login screens on legitimate banking apps to capture your credentials. The app looks and behaves normally, but everything you type goes to the attacker.</li>
<li><strong>Adware:</strong> Displays aggressive ads, redirects your browser, and collects browsing data for advertising profiles.</li>
<li><strong>Spyware:</strong> Monitors calls, messages, location, and even activates your camera and microphone without your knowledge.</li>
<li><strong>Cryptominers:</strong> Use your phone's processor to mine cryptocurrency, draining your battery and degrading performance.</li>
</ul>
<p><strong>Mobile protection:</strong> Keep your OS updated, download apps only from official stores, review app permissions regularly, don't jailbreak/root your device (this removes built-in security protections), and consider a mobile security app from a reputable vendor.</p>

<h3>Practical Exercise: Secure Your Devices</h3>
<ol>
<li>Verify that Windows Defender (or your antivirus) is active and up to date. Check the definition date — it should be today's date.</li>
<li>Install Malwarebytes (free version) and run a full system scan. Review any items it finds.</li>
<li>Check for operating system updates and install them. Enable automatic updates if not already enabled.</li>
<li>Review installed programs and uninstall anything you don't recognize or use. On Windows, go to Settings > Apps. On Mac, check the Applications folder.</li>
<li>Set up automatic updates for your browser and key applications (Office, Adobe, etc.).</li>
<li>Enable your firewall if it's not already active. On Windows, check Windows Defender Firewall settings.</li>
<li>Scan any USB drives you use regularly for malware.</li>
<li>Review app permissions on your phone — check what each app can access and revoke unnecessary permissions.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Malware includes viruses, worms, trojans, ransomware, spyware, adware, rootkits, fileless malware, and mobile malware. Each type has different infection methods and defenses.</li>
<li>Ransomware is the most devastating threat — maintain offline backups (3-2-1 rule) and keep software updated. Prevention is far cheaper than recovery.</li>
<li>Antivirus software (Windows Defender + Malwarebytes) provides essential protection for most users. Keep definitions updated and run regular scans.</li>
<li>Download software only from official sources and read installation prompts carefully. "Free" software is often the most expensive in terms of security.</li>
<li>Watch for signs of infection: slow performance, pop-ups, unknown programs, unusual network activity, and encrypted files.</li>
<li>If infected: disconnect immediately, boot into Safe Mode, scan with multiple tools, change passwords from a clean device, restore from backup, and report the incident.</li>
<li>Mobile devices face unique threats: updated OS, official app stores only, careful permission management, and no jailbreaking/rooting.</li>
</ul>
`,

  6: `
<h2>Your Data is Your Digital Identity</h2>
<p>Every action you take online generates data — every search, click, purchase, location check-in, and social media post creates a digital trail. This data is collected, analyzed, bought, and sold by companies, advertisers, data brokers, and sometimes governments. In Africa, where digital adoption is accelerating rapidly, millions of people are generating vast amounts of data without understanding how it's being used, who has access to it, and what the long-term implications are. Understanding data privacy and managing your digital footprint is essential for protecting your identity, reputation, and freedom.</p>

<h3>What is Data Privacy?</h3>
<p>Data privacy is your right to control how your personal information is collected, used, and shared. It encompasses several types of data that together paint a complete picture of your life:</p>
<ul>
<li><strong>Personal data:</strong> Information that identifies you — name, email, phone number, national ID number, passport number, addresses (physical and email), date of birth, and family relationships. This data can be used to impersonate you, open accounts in your name, or commit identity fraud.</li>
<li><strong>Behavioral data:</strong> How you act online — browsing history, search queries, purchase patterns, app usage, content you view, and time spent on different activities. This data reveals your interests, habits, political views, health concerns, and financial status.</li>
<li><strong>Biometric data:</strong> Your physical characteristics — fingerprints, face geometry, voice patterns, iris patterns, and even your typing rhythm. Biometric data is particularly sensitive because, unlike a password, you cannot change your fingerprints if they're compromised.</li>
<li><strong>Location data:</strong> Where you are or have been — GPS coordinates, Wi-Fi connections, cell tower data, and even Bluetooth device proximity. Location data reveals where you live, work, worship, seek medical care, and spend your time.</li>
<li><strong>Financial data:</strong> Your economic activities — bank accounts, credit cards, spending patterns, income estimates, and transaction histories. This data can be used for fraud, discrimination, or targeted manipulation.</li>
<li><strong>Health data:</strong> Information about your physical or mental health — medical records, fitness tracker data, search queries about symptoms, and insurance claims. Health data is among the most sensitive and most frequently mishandled.</li>
</ul>

<h3>The Data Economy</h3>
<p>Your personal data has monetary value — and it's more valuable than most people realize. Companies collect it to:</p>
<ul>
<li><strong>Target advertising:</strong> The primary business model of social media platforms. Your data determines which ads you see, and advertisers pay premium prices for highly targeted audiences. Facebook, Google, and TikTok make billions by selling access to your attention based on your data profile.</li>
<li><strong>Build profiles:</strong> Creating detailed portraits of your interests, habits, relationships, and preferences. These profiles are far more detailed than most people realize — a data broker might know your income range, health conditions, political affiliation, relationship status, and what you had for lunch yesterday.</li>
<li><strong>Train AI models:</strong> Your data helps improve machine learning algorithms. Every search, click, and interaction feeds AI systems that become better at predicting (and influencing) your behavior.</li>
<li><strong>Make decisions:</strong> Credit scores, insurance rates, job applications, housing applications, and even criminal justice decisions are influenced by your data. Algorithms make decisions about you based on data you may not even know exists about you.</li>
<li><strong>Sell to third parties:</strong> Data brokers — companies like Acxiom, Experian, and LexisNexis — collect data from hundreds of sources, combine it into detailed profiles, and sell it to advertisers, insurers, employers, and anyone willing to pay. Most people don't know these companies exist, yet they hold extensive information about you.</li>
</ul>
<p>In Africa, the data economy is growing rapidly. Mobile network operators have detailed records of your location, calls, and internet usage. Mobile money providers know your financial transactions. Social media platforms know your social connections and interests. This data is valuable — and it's being collected whether you realize it or not.</p>

<h3>Privacy Regulations Around the World</h3>
<p>Various laws protect data privacy, though protections vary significantly across Africa:</p>
<ul>
<li><strong>GDPR (European Union):</strong> The gold standard for data protection. Gives individuals rights to access, correct, delete, and port their data. Requires explicit consent for data collection. Imposes heavy fines (up to 4% of global revenue) for violations. Any African company serving EU customers must comply.</li>
<li><strong>CCPA (California, USA):</strong> Gives California residents rights to know what data is collected, request deletion, and opt out of data sales. Less comprehensive than GDPR but influential.</li>
<li><strong>Kenya Data Protection Act (2019):</strong> Modeled after GDPR. Establishes data protection principles, creates a Data Commissioner to enforce compliance, and requires organizations to register with the Office of the Data Protection Commissioner. Enforcement is growing but still developing.</li>
<li><strong>Nigeria Data Protection Regulation (2019):</strong> Requires organizations to protect personal data and report breaches. The Nigeria Data Protection Commission (NDPC) oversees enforcement. Nigeria has been more active in enforcement than many African countries.</li>
<li><strong>South Africa POPIA (2020):</strong> Protects personal information processing with conditions for lawful processing. The Information Regulator oversees enforcement. POPIA has teeth — organizations can face fines and imprisonment for violations.</li>
<li><strong>Ghana Data Protection Act (2012):</strong> Establishes the Data Protection Commission and sets out principles for data processing. Enforcement is developing.</li>
<li><strong>Tanzania Electronic and Postal Communications (Online Content) Regulations (2018):</strong> Includes data localization requirements and government access provisions that concern privacy advocates.</li>
</ul>
<p>While these laws provide frameworks, enforcement varies significantly. Many regions still lack comprehensive data protection legislation. Proactive protection is essential regardless of your country's legal framework.</p>

<h3>Your Digital Footprint</h3>
<p>Your digital footprint is the trail of data you leave online. It has two components:</p>
<ul>
<li><strong>Active footprint:</strong> Data you intentionally share — social media posts, comments, reviews, emails, forum posts, uploaded photos and videos. You choose to create this data, but once shared, you lose control over how it's used and who sees it. A post you made ten years ago can resurface and affect job applications, relationships, or legal proceedings today.</li>
<li><strong>Passive footprint:</strong> Data collected without your direct awareness — browsing history, location data, device information, IP address, search history, purchase records, and metadata about your communications. This data is collected automatically by websites, apps, ISPs, and advertisers. You may not even know it's being collected.</li>
</ul>
<p>Your digital footprint is permanent and increasingly public. Future employers, romantic partners, educational institutions, landlords, insurers, and others will search for you online. What they find may influence their decisions about you. In Africa, where online reputation is increasingly important for business and employment, managing your digital footprint has direct economic implications.</p>

<h3>Managing Social Media Privacy</h3>
<p>Social media platforms are the largest sources of personal data exposure:</p>
<ul>
<li><strong>Review privacy settings:</strong> Facebook, Instagram, Twitter/X, LinkedIn, and TikTok all have privacy settings. Configure them to limit who can see your posts, profile, and personal information. Don't rely on default settings — they typically favor maximum data sharing.</li>
<li><strong>Limit personal information:</strong> Don't post your full birth date, home address, phone number, daily routine, or travel plans publicly. This information can be used for identity theft, burglary, or social engineering.</li>
<li><strong>Control photo tagging:</strong> Disable automatic photo tagging and review tags before they appear on your profile. Photos can reveal your location, companions, and activities.</li>
<li><strong>Be cautious with quizzes and apps:</strong> "What Star Wars character are you?" quizzes often collect data for advertising profiles. They may also harvest your friend list and personal information. Review app permissions regularly and revoke access for apps you no longer use.</li>
<li><strong>Periodic audits:</strong> Review and delete old posts that no longer represent you. Remove location data from posts. Consider what a stranger could learn about you from your public posts.</li>
<li><strong>Separate personal and professional:</strong> Consider maintaining separate accounts for personal and professional use. Don't accept connection requests from people you don't know.</li>
</ul>

<h3>Browser Privacy</h3>
<p>Your browser reveals significant information about you — every site you visit, every search you make, every product you view:</p>
<ul>
<li><strong>Clear cookies regularly:</strong> Cookies track your browsing across websites. Clear them periodically or use cookie-blocking extensions. Consider setting your browser to clear cookies on exit.</li>
<li><strong>Use private/incognito mode:</strong> Prevents your browser from saving history, cookies, and form data locally. Useful for sensitive searches but doesn't make you anonymous — your ISP and network administrator can still see your activity, and websites can still track you through other methods.</li>
<li><strong>Use privacy-focused browsers:</strong> Firefox with strict tracking protection, Brave (blocks ads and trackers by default), or Tor (maximum anonymity but slower). Each offers different levels of privacy protection.</li>
<li><strong>Review browser permissions:</strong> Websites can access your location, camera, microphone, and notifications. Grant these permissions sparingly and review them periodically.</li>
<li><strong>Disable third-party cookies:</strong> Third-party cookies are primarily used for advertising tracking across sites. Disabling them significantly reduces cross-site tracking.</li>
</ul>

<h3>Search Engine Privacy</h3>
<p>Standard search engines (Google, Bing) track every search you make, building a detailed profile of your interests, health concerns, financial situation, political views, and personal relationships. Privacy alternatives:</p>
<ul>
<li><strong>DuckDuckGo:</strong> Does not track searches or create user profiles. Uses results from multiple sources. The default search engine for privacy-conscious users.</li>
<li><strong>Startpage:</strong> Delivers Google results without the tracking. A good compromise between result quality and privacy.</li>
<li><strong>Brave Search:</strong> Independent index, no tracking, no profiling. Built by the team behind the Brave browser.</li>
</ul>
<p>Switching your default search engine is one of the simplest and most impactful privacy changes you can make. It takes 30 seconds and immediately stops one of the largest data collection pipelines in your digital life.</p>

<h3>Data Breaches: When Your Data is Exposed</h3>
<p>Data breaches — when hackers access company databases — are increasingly common. In 2023 alone, billions of records were exposed in breaches at companies like MOVEit, T-Mobile, and Facebook. In Africa, major breaches have affected telecommunications companies, banks, and government databases.</p>
<p><strong>What to do about breaches:</strong></p>
<ul>
<li><strong>Check "Have I Been Pwned":</strong> Enter your email at haveibeenpwned.com to see if your data has been exposed in known breaches. Check regularly — new breaches are added constantly.</li>
<li><strong>Change compromised passwords:</strong> If your credentials were exposed, change them immediately. Don't wait — attackers start testing breached credentials within hours.</li>
<li><strong>Monitor financial accounts:</strong> Watch for unauthorized transactions if financial data was exposed. Set up transaction alerts for real-time notification.</li>
<li><strong>Freeze your credit:</strong> If your national ID number or equivalent was exposed, place a credit freeze to prevent identity theft. In Kenya, contact the Credit Reference Bureau. In Nigeria, contact CRC Credit Bureau.</li>
<li><strong>Enable MFA:</strong> Add multi-factor authentication to all compromised accounts and any accounts that support it.</li>
<li><strong>Be alert for follow-up attacks:</strong> Breached data is often used for targeted phishing. Be extra cautious with emails and calls referencing your personal information.</li>
</ul>

<h3>Protecting Children's Privacy</h3>
<p>Children's data deserves special protection because children cannot make informed consent decisions about data collection:</p>
<ul>
<li>Never share children's full names, schools, locations, or photos publicly on social media. Parents routinely share information that predators and scammers can use.</li>
<li>Review privacy settings on devices and apps children use. Set up parental controls to limit data collection.</li>
<li>Educate children about what information is safe to share online and what is not. Start these conversations early.</li>
<li>Use parental controls to limit data collection by apps and websites. Many apps designed for children collect far more data than necessary.</li>
<li>Understand COPPA (Children's Online Privacy Protection Act) and similar local regulations that restrict data collection from children under 13.</li>
<li>Consider the long-term implications — a child's digital footprint starts at birth when parents post photos and information about them.</li>
</ul>

<h3>Practical Exercise: Privacy Audit</h3>
<ol>
<li>Google yourself. What information appears? Can you remove anything concerning? Set up Google Alerts for your name to monitor new mentions.</li>
<li>Check haveibeenpwned.com for all your email addresses. Change any compromised passwords immediately.</li>
<li>Review privacy settings on your top 3 social media accounts. Switch everything to the most private settings available.</li>
<li>Switch your default search engine to DuckDuckGo. It takes 30 seconds and immediately improves your privacy.</li>
<li>Review browser permissions and revoke unnecessary access (location, camera, microphone, notifications).</li>
<li>Download your Google and Facebook data to see what they know about you. Google: takeout.google.com. Facebook: Settings > Your Facebook Information > Download Your Information.</li>
<li>Review app permissions on your phone. Revoke access for any apps that don't need the permissions they have.</li>
<li>Set up a separate email address for non-essential accounts (newsletters, promotions, free trials). Keep your primary email for important accounts only.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Every online action generates data — your digital footprint is permanent and may influence future opportunities, from employment to housing to relationships.</li>
<li>Data brokers collect and sell detailed profiles about you without your direct knowledge. You have more data floating around than you realize.</li>
<li>Privacy laws (GDPR, Kenya DPA, Nigeria NDPR, South Africa POPIA) provide frameworks but enforcement varies — proactive protection is essential regardless of your location.</li>
<li>Manage your social media privacy: review settings, limit personal information, control photo tagging, and audit old posts regularly.</li>
<li>Use privacy-focused tools: DuckDuckGo for search, Firefox/Brave for browsing, Signal for messaging. Small changes, big impact.</li>
<li>Check "Have I Been Pwned" regularly and act quickly when breaches are discovered. Time is critical after a breach.</li>
<li>Protect children's privacy as carefully as your own — they cannot make informed consent decisions, and their digital footprint starts at birth.</li>
</ul>
`,

  7: `
<h2>Securing Your Digital Wallet</h2>
<p>Mobile money has transformed financial access across Africa in ways that would have seemed impossible just two decades ago. M-Pesa, Airtel Money, MTN Mobile Money, and similar services have brought banking to millions who never had access to traditional financial institutions. In Kenya alone, M-Pesa processes over $314 billion in annual transactions — more than the country's GDP. But this extraordinary convenience comes with new security risks that every user must understand and address. This lesson focuses specifically on protecting your mobile money and digital payment accounts from the threats that are most common in Africa.</p>

<h3>How Mobile Money Works</h3>
<p>Understanding how mobile money works helps you understand where the vulnerabilities lie. Mobile money links your phone number to a financial account, allowing you to send, receive, and store money using your phone. The system typically works through:</p>
<ul>
<li><strong>SIM card:</strong> Your phone number is your account identifier. This is a critical security dependency — whoever controls your phone number controls your account access. This is why SIM swap fraud is so devastating.</li>
<li><strong>PIN:</strong> A personal identification number authorizes transactions. Your PIN is the primary barrier between your money and an attacker. It must be strong and kept secret.</li>
<li><strong>Agent network:</strong> Physical locations (kiosks, shops, banks) where you can deposit or withdraw cash. Agents verify your identity through your phone number and PIN.</li>
<li><strong>USSD/SMS interface:</strong> Menu-driven interface for transactions (works on basic phones without internet). USSD sessions are unencrypted, which creates specific security considerations.</li>
<li><strong>Mobile app:</strong> Smartphone application with additional features, better interface, and often stronger security (encryption, biometric authentication).</li>
<li><strong>Backend systems:</strong> Secure servers operated by the mobile money provider that process transactions, maintain balances, and interface with banks and other financial institutions.</li>
</ul>

<h3>Common Mobile Money Threats</h3>
<p>Understanding the threats is the first step to defending against them:</p>
<ul>
<li><strong>SIM swap fraud:</strong> The most devastating mobile money attack. Attackers convince your mobile provider to transfer your phone number to a new SIM — either by impersonating you at a service center or by corrupting a mobile shop employee. Once they have your number, they receive all your calls, texts, and critically, your OTPs (one-time passwords). With your OTP, they can reset your mobile money PIN and drain your account. SIM swap fraud costs Africans millions of dollars annually.</li>
<li><strong>Social engineering:</strong> Scammers call or message you pretending to be from your mobile provider (Safaricom, Airtel, MTN), your bank, or even the police. They create urgency — "Your account has been compromised" or "We need to verify your identity" — and ask for your PIN, OTP, or personal information. Legitimate providers never ask for your PIN over the phone.</li>
<li><strong>Phishing SMS:</strong> Fake messages that appear to come from your mobile money provider. They may say "Your account has been suspended, click here to verify" or "You've won a prize, claim here." The links lead to fake websites that capture your login credentials.</li>
<li><strong>Physical theft:</strong> If someone steals your unlocked phone, they may be able to access your mobile money account — especially if your PIN is simple (1234, your birth year) or if you've saved your PIN in your phone's notes.</li>
<li><strong>Malware:</strong> Malicious apps that intercept SMS messages (containing OTPs) or record your PIN as you type it. Fake mobile money apps or "free" apps from unofficial stores are common carriers.</li>
<li><strong>Shoulder surfing:</strong> Someone watching you enter your PIN at an ATM, agent location, or even in public. In crowded matatus (minibuses) or markets, this is a real risk.</li>
<li><strong>Public Wi-Fi attacks:</strong> Intercepting data when you use mobile money apps on unsecured networks. While mobile money apps use encryption, the network itself may be compromised.</li>
<li><strong>Agent fraud:</strong> Dishonest agents who skim your card, record your PIN, or process unauthorized transactions. This is less common but does occur, especially in rural areas with less oversight.</li>
</ul>

<h3>Protecting Your Mobile Money Account</h3>
<ul>
<li><strong>Use a strong PIN:</strong> Don't use obvious combinations — 1234, 0000, your birth year (1990), repeated digits (1111), or sequential numbers (4321). These are the first combinations attackers try. Choose a PIN that has no obvious pattern and isn't related to your personal information. Change your PIN periodically — every 3-6 months is a good practice.</li>
<li><strong>Never share your PIN or OTP:</strong> This cannot be emphasized enough. Your mobile provider will NEVER ask for your PIN. No legitimate service requires you to share one-time passwords. If someone asks for your PIN or OTP, it is always a scam — no exceptions.</li>
<li><strong>Enable transaction alerts:</strong> Set up SMS or push notifications for every transaction — sends, receives, withdrawals, and balance inquiries. If you receive an alert for a transaction you didn't make, act immediately. Every second counts in fraud response.</li>
<li><strong>Set transaction limits:</strong> Most mobile money services allow you to set daily transaction limits. Set these low enough to limit damage from fraud but high enough for your normal usage. If your daily limit is KES 50,000 and an attacker drains your account, that's the maximum they can take in a day.</li>
<li><strong>Lock your phone:</strong> Use biometric authentication (fingerprint, face recognition) or a strong PIN/pattern. Enable auto-lock after 30-60 seconds. A stolen unlocked phone is a direct path to your mobile money account.</li>
<li><strong>Keep your SIM secure:</strong> Register your SIM with your provider and set up a SIM PIN to prevent unauthorized SIM changes. Contact your provider to enable SIM PIN protection.</li>
<li><strong>Update your app:</strong> Keep your mobile money app updated to the latest version. Updates often include security patches for newly discovered vulnerabilities.</li>
<li><strong>Use the official app:</strong> Download your mobile money app only from official app stores (Google Play, Apple App Store). Fake apps that look identical to legitimate ones are a common attack vector.</li>
</ul>

<h3>SIM Swap Prevention and Detection</h3>
<p>SIM swap fraud deserves detailed attention because it is one of the most devastating attacks — once complete, the attacker has full control of your mobile money account:</p>
<ul>
<li><strong>What happens:</strong> The attacker contacts your mobile provider — either by calling customer service, visiting a service center, or corrupting a shop employee. They impersonate you using personal information from data breaches or social engineering (they may have obtained your ID number, date of birth, and mother's name from a data breach or by befriending your relatives on social media). They request a new SIM for your number, claiming theirs was lost or damaged.</li>
<li><strong>Prevention:</strong>
<ul>
<li>Set up a PIN or password with your mobile provider that is required for any SIM changes. This is the single most effective prevention measure.</li>
<li>Don't share personal information on social media that could be used to impersonate you — full name, ID number, date of birth, mother's maiden name, address.</li>
<li>Be cautious about what information you provide in surveys, competitions, or online forms — this data can be used for social engineering.</li>
<li>If possible, use a secondary phone number for non-essential registrations, keeping your primary number for banking and sensitive accounts.</li>
</ul>
</li>
<li><strong>Detection:</strong>
<ul>
<li>If your phone suddenly loses signal (especially if you haven't changed locations or done anything to trigger it), this is the #1 sign of a SIM swap in progress. An attacker may have just activated a new SIM with your number.</li>
<li>If you suddenly can't make calls or send SMS, even though your phone appears to have signal, contact your provider immediately from a different phone.</li>
<li>If you receive unexpected notifications about account changes you didn't initiate, contact your provider immediately.</li>
</ul>
</li>
<li><strong>Response:</strong> If you suspect a SIM swap: contact your mobile provider immediately from a different phone or in person at a service center. Request that they deactivate the fraudulent SIM. Change your mobile money PIN immediately. Check your account for unauthorized transactions and report any to your provider and the police.</li>
</ul>

<h3>Secure Online Payments</h3>
<p>When making online purchases or payments:</p>
<ul>
<li><strong>Verify the website:</strong> Check for HTTPS (padlock icon), correct URL (not a slightly misspelled version), and legitimate contact information. Fake shopping sites are common — they look professional but steal your payment information. Search for reviews of the site before entering payment details.</li>
<li><strong>Use virtual cards:</strong> Some banks offer virtual card numbers for online transactions. These are single-use or limited-use cards that protect your real card number. If the virtual card number is compromised, your real card remains safe.</li>
<li><strong>Don't save card details:</strong> Don't let browsers or websites store your credit card information unless you trust them completely. Each stored card is a potential point of compromise.</li>
<li><strong>Use payment intermediaries:</strong> Services like PayPal, Stripe, or M-Pesa's online payment system add a layer between you and the merchant, preventing direct exposure of your card details. The merchant never sees your actual card number.</li>
<li><strong>Check statements regularly:</strong> Review your mobile money and bank statements weekly for unauthorized transactions. Set up transaction alerts for real-time notification. Don't wait for your monthly statement — by then, the damage may be extensive.</li>
<li><strong>Use strong authentication:</strong> Enable MFA on all payment accounts. Use your password manager to generate unique passwords for shopping sites.</li>
</ul>

<h3>Cryptocurrency Safety</h3>
<p>As cryptocurrency adoption grows in Africa — driven by remittance needs, limited banking access, and investment interest — so do cryptocurrency scams:</p>
<ul>
<li><strong>Investment scams:</strong> Promises of guaranteed high returns are ALWAYS scams. "Double your money in 24 hours" or "Earn 10% daily" are classic scam language. Legitimate investments carry risk and never guarantee returns. If someone you met on social media is promising guaranteed crypto returns, it's a scam.</li>
<li><strong>Phishing for wallets:</strong> Fake wallet apps or websites that steal your private keys or seed phrases. Always download wallet apps from official sources and verify the URL before entering any credentials.</li>
<li><strong>Pump and dump schemes:</strong> Groups artificially inflate a cryptocurrency's price through coordinated buying and hype, then sell at the peak, leaving others with losses. Social media "crypto groups" that promise "guaranteed gains" are often running these schemes.</li>
<li><strong>Romance scams:</strong> Attackers build romantic relationships online, then introduce the victim to "amazing investment opportunities" in cryptocurrency. The investment platform is fake — the money goes directly to the scammer.</li>
<li><strong>Protection:</strong>
<ul>
<li>Use only reputable exchanges with strong security records and regulatory compliance.</li>
<li>Enable all security features — MFA, withdrawal whitelists, email confirmations for withdrawals.</li>
<li>Store large amounts in hardware wallets (cold storage) — devices like Ledger or Trezor that keep your private keys offline.</li>
<li>Never share your private keys or seed phrases with anyone, for any reason, ever. No legitimate service will ever ask for them.</li>
<li>Be skeptical of anyone promoting cryptocurrency investments on social media, especially through direct messages.</li>
</ul>
</li>
</ul>

<h3>Banking App Security</h3>
<p>If you use mobile banking apps (KCB, Equity, FNB, Absa, etc.):</p>
<ul>
<li><strong>Download only from official stores:</strong> Fake banking apps are a common attack vector. They look identical to legitimate apps but capture your credentials. Always download from your bank's official website or the official app store.</li>
<li><strong>Review app permissions:</strong> A banking app shouldn't need access to your contacts, camera (beyond check deposits), or microphone beyond what's necessary. Excessive permissions may indicate a malicious app.</li>
<li><strong>Don't root/jailbreak:</strong> Rooted or jailbroken phones remove security protections that banking apps rely on. Banking apps may refuse to run on compromised devices — and for good reason.</li>
<li><strong>Use device binding:</strong> Many banking apps bind to your specific device. If your phone is stolen, the app won't work on another device without verification. This is a security feature — don't try to bypass it.</li>
<li><strong>Log out after transactions:</strong> Don't leave banking sessions active. Close the app completely after each session.</li>
<li><strong>Use biometric authentication:</strong> Enable fingerprint or face recognition for banking app login. It's more secure than a simple PIN and more convenient.</li>
</ul>

<h3>Business Payment Security</h3>
<p>If you run a business that accepts mobile payments (M-Pesa Till, Airtel Money Merchant, etc.):</p>
<ul>
<li><strong>Verify payments:</strong> Don't trust SMS confirmations alone — verify through your business dashboard. SMS messages can be spoofed, and confirmation messages can be faked.</li>
<li><strong>Separate accounts:</strong> Use a dedicated business mobile money account, separate from personal funds. This simplifies accounting and limits personal exposure if the business account is compromised.</li>
<li><strong>Employee training:</strong> Train staff on social engineering tactics targeting businesses. Employees who handle mobile money should know how to verify payments, recognize fraud attempts, and respond to suspicious activity.</li>
<li><strong>Transaction reconciliation:</strong> Daily reconciliation catches unauthorized transactions quickly. Compare your records with the mobile money provider's records daily.</li>
<li><strong>Limit access:</strong> Only authorized personnel should have access to business mobile money accounts. Use separate PINs for different employees if your provider supports it.</li>
<li><strong>Secure your Till/Paybill number:</strong> Don't share your Till or Paybill number publicly where it could be used for social engineering. Keep business and personal mobile money accounts separate.</li>
</ul>

<h3>What to Do If You're a Victim</h3>
<ol>
<li><strong>Contact your provider immediately:</strong> Call customer service or visit a service center. Report the fraud and request account freeze. Every minute counts — the attacker may still have access.</li>
<li><strong>Change all PINs:</strong> Mobile money PIN, bank PINs, email passwords — everything connected to the compromised account. Change them from a clean, trusted device.</li>
<li><strong>Report to police:</strong> File a formal report for investigation and potential recovery. In Kenya, visit your nearest police station or report to the DCI. In Nigeria, report to the EFCC or your local police. The report creates a paper trail that may help recovery.</li>
<li><strong>Check other accounts:</strong> If your phone was compromised, check all financial and email accounts for unauthorized activity. The attacker may have accessed more than just your mobile money.</li>
<li><strong>Document everything:</strong> Save messages, transaction records, screenshots, and communication with your provider. This documentation is essential for investigation and potential recovery.</li>
<li><strong>Alert contacts:</strong> If your accounts were used to scam others (e.g., the attacker sent messages from your number asking friends to send money), warn your contacts immediately.</li>
<li><strong>Monitor your accounts:</strong> Continue monitoring for weeks after the incident. Some attackers maintain access and strike again after you think the situation is resolved.</li>
</ol>

<h3>Practical Exercise: Secure Your Mobile Money</h3>
<ol>
<li>Set up a SIM PIN with your mobile provider (or verify you have one). Call customer service or visit a service center to enable this.</li>
<li>Enable transaction alerts for all mobile money activity — sends, receives, withdrawals, and balance inquiries.</li>
<li>Set daily transaction limits appropriate for your usage. If you typically transact KES 10,000 per day, don't leave your limit at KES 100,000.</li>
<li>Change your mobile money PIN to a strong, unique combination. Avoid birth years, repeated digits, and sequential numbers.</li>
<li>Review and remove any linked devices or saved cards you don't recognize.</li>
<li>Check your phone for any unfamiliar apps and uninstall them. Only keep apps from official stores.</li>
<li>Review your mobile money transaction history for any unauthorized transactions.</li>
<li>Ensure your phone has a strong lock (biometric or 6+ digit PIN) and auto-locks after 30-60 seconds.</li>
</ol>

<h3>Key Takeaways</h3>
<ul>
<li>Mobile money fraud (SIM swap, social engineering, phishing) is the most common financial cybercrime in Africa, costing millions of dollars annually.</li>
<li>Never share your PIN or OTP — legitimate providers NEVER ask for them. No exceptions, no circumstances, no urgency.</li>
<li>Set up a SIM PIN with your mobile provider to prevent unauthorized SIM changes. This is the single most effective defense against SIM swap fraud.</li>
<li>Enable transaction alerts and set appropriate daily transaction limits. Early detection limits damage.</li>
<li>Verify payments through your dashboard, not just SMS confirmations. SMS can be spoofed.</li>
<li>Cryptocurrency investments promising guaranteed returns are ALWAYS scams. Legitimate investments carry risk.</li>
<li>If victimized: contact your provider immediately, change all PINs, file a police report, and monitor all accounts for weeks afterward.</li>
</ul>
`,

  8: `
<h2>Making Security a Habit</h2>
<p>You have learned about threats, passwords, phishing, network safety, malware, privacy, and mobile money security. This final lesson ties everything together into a sustainable personal cybersecurity practice — a set of habits and routines that protect you continuously, not just when you're thinking about security. The goal is to make security automatic, like locking your door when you leave home. You don't think about it — you just do it.</p>

<h3>The Security Mindset</h3>
<p>Cybersecurity is not a product you buy or a one-time setup. It is a mindset — a way of approaching digital interactions with appropriate caution and awareness. Developing this mindset is the most important step in your security journey:</p>
<ul>
<li><strong>Assume breach:</strong> Act as if any system could be compromised. Don't put all your trust in a single defense layer. If your email is hacked, your MFA should still protect your accounts. If your password is stolen, your unique passwords for other accounts should limit the damage. Assume the worst and build defenses accordingly.</li>
<li><strong>Least privilege:</strong> Give systems, apps, and people only the minimum access they need. If an app doesn't need your contacts, don't grant permission. If an employee doesn't need access to financial records, don't give it. If a website doesn't need your location, deny it. Every permission you grant is a potential attack surface.</li>
<li><strong>Defense in depth:</strong> Use multiple overlapping security measures. If one fails, another catches the threat. A strong password + MFA + unique passwords for each account + a password manager = multiple layers of defense. Even if one layer is breached, the others remain intact.</li>
<li><strong>Verify, then trust:</strong> Verify unusual requests, even from people you know, through a separate communication channel. A quick phone call or in-person check can prevent devastating losses. "Trust but verify" is the foundation of practical security.</li>
<li><strong>Stay skeptical:</strong> Question everything that seems even slightly unusual — unexpected emails, unusual requests, too-good-to-be-true offers, urgent demands. Your skepticism is your immune system.</li>
</ul>

<h3>Your Security Routine</h3>
<p>Build these habits into your daily, weekly, monthly, and annual routines. Consistency is key — sporadic security is weak security:</p>
<p><strong>Daily (takes 2-3 minutes):</strong></p>
<ul>
<li>Lock your devices when not in use. Enable auto-lock after 30-60 seconds of inactivity.</li>
<li>Be cautious with links and attachments in emails and messages. Hover before clicking. Think before opening.</li>
<li>Verify unexpected requests through a separate channel. A 30-second phone call can prevent a major loss.</li>
<li>Log out of sensitive sessions when finished — especially banking, work systems, and email on shared devices.</li>
<li>Check transaction alerts on your phone for any unauthorized activity.</li>
</ul>

<p><strong>Weekly (takes 10-15 minutes):</strong></p>
<ul>
<li>Review transaction alerts on mobile money and bank accounts. Look for anything you don't recognize.</li>
<li>Check for software and OS updates and install them. Enable automatic updates where possible.</li>
<li>Review any suspicious activity on your accounts — unusual logins, password reset emails you didn't request, or notifications about account changes.</li>
<li>Back up important photos and documents to cloud storage or an external drive.</li>
</ul>

<p><strong>Monthly (takes 30-60 minutes):</strong></p>
<ul>
<li>Review and remove unused apps and browser extensions. Each unused app is a potential vulnerability.</li>
<li>Clear browser cookies and cache. Consider setting your browser to clear data on exit.</li>
<li>Check haveibeenpwned.com for your email addresses. Change any compromised passwords immediately.</li>
<li>Review social media privacy settings and old posts. Remove anything that could be used against you.</li>
<li>Check app permissions on your phone — revoke access for apps that don't need the permissions they have.</li>
<li>Review your password manager for any weak or reused passwords that still need updating.</li>
</ul>

<p><strong>Quarterly (takes 1-2 hours):</strong></p>
<ul>
<li>Update passwords for critical accounts (email, banking, work). Even with a password manager, periodic updates add a layer of protection.</li>
<li>Review connected apps and revoke unnecessary access. Many services allow third-party apps to access your data — review and clean up regularly.</li>
<li>Back up important data to an external drive or secure cloud. Test your backups by restoring a file to verify they work.</li>
<li>Review and update your emergency response plan. Who do you contact if compromised? Have the numbers saved.</li>
<li>Check for new security tools or practices that might improve your protection.</li>
</ul>

<p><strong>Annually (takes half a day):</strong></p>
<ul>
<li>Comprehensive review of all accounts and security settings. Go through every account in your password manager.</li>
<li>Review and update your data privacy preferences across all services.</li>
<li>Update your emergency contact list and recovery information for critical accounts.</li>
<li>Evaluate new security tools and practices. The security landscape evolves — your practices should too.</li>
<li>Review your personal security plan document and update it with any changes.</li>
<li>Consider taking a security awareness course or certification to deepen your knowledge.</li>
</ul>

<h3>Securing Your Home Network and IoT</h3>
<p>Your home network is your digital perimeter. Beyond the basics covered in Lesson 4, consider the growing ecosystem of connected devices:</p>
<ul>
<li><strong>IoT device security:</strong> Smart cameras, doorbells, thermostats, speakers, refrigerators, and even light bulbs are potential entry points. They often have weak default passwords, infrequent updates, and minimal security features. Change default passwords immediately, update firmware regularly, and isolate them on a guest network.</li>
<li><strong>Guest network:</strong> Always give visitors access to a guest network, not your main network. This prevents a guest's potentially compromised device from attacking your main devices. Most modern routers support creating a guest network with a separate password.</li>
<li><strong>Router administration:</strong> Disable remote administration. Only manage your router from within your home network. Change the default admin password to something strong.</li>
<li><strong>Network monitoring:</strong> Some routers and security tools can alert you when new devices connect to your network. This can help detect unauthorized access or compromised devices.</li>
</ul>

<h3>Securing Your Digital Legacy</h3>
<p>What happens to your digital accounts if you are unable to access them — due to illness, travel, or death? Planning for this is not morbid; it's responsible:</p>
<ul>
<li><strong>Designate a digital executor:</strong> Someone you trust who can manage your accounts if something happens to you. Choose someone technically capable and trustworthy. Discuss your wishes with them.</li>
<li><strong>Document critical accounts:</strong> Keep a secure list of your most important accounts (stored in your password manager or a physical safe). Include account names, recovery options, and any special instructions.</li>
<li><strong>Use account recovery options:</strong> Set up backup email addresses and phone numbers for account recovery. Ensure your recovery information is current and accessible to your designated executor.</li>
<li><strong>Consider a digital will:</strong> For valuable digital assets (cryptocurrency wallets, online businesses, important photos, intellectual property). Include access instructions, private keys (for crypto), and your wishes for each asset.</li>
<li><strong>Keep recovery information current:</strong> If you change your phone number or email, update your recovery information across all accounts. Outdated recovery information can lock you out permanently.</li>
</ul>

<h3>Workplace Cybersecurity</h3>
<p>Your security practices at work affect not just you but your entire organization. A single compromised employee can be the entry point for an attack on the whole company:</p>
<ul>
<li><strong>Follow company policies:</strong> Acceptable use policies, password requirements, data handling procedures, and remote work policies exist for good reasons. They are the minimum baseline — aim to exceed them.</li>
<li><strong>Report incidents immediately:</strong> If you notice something suspicious — unusual emails, unexpected pop-ups, strange system behavior, or unauthorized access — report it. Early reporting limits damage. Most organizations have an incident response process; use it.</li>
<li><strong>Be cautious with personal devices:</strong> Using personal phones or laptops for work (BYOD — Bring Your Own Device) creates additional risks. Follow your organization's BYOD policy. Keep personal and work data separate where possible.</li>
<li><strong>Physical security:</strong> Don't leave devices unattended — even for a moment. Lock your computer when you step away (Windows: Win+L, Mac: Ctrl+Cmd+Q). Don't discuss sensitive information in public areas — elevators, restaurants, public transport. Use privacy screens on laptops in public spaces.</li>
<li><strong>Email caution:</strong> Verify requests for sensitive information, especially if they involve money, data transfers, or credential sharing. Business email compromise is one of the most costly cyber attacks.</li>
<li><strong>Clean desk policy:</strong> Don't leave sensitive documents, passwords written on paper, or unlocked devices visible on your desk. Physical security is part of cybersecurity.</li>
</ul>

<h3>Teaching Others</h3>
<p>Cybersecurity is a community effort. Your security is only as strong as the weakest link in your social and professional network:</p>
<ul>
<li><strong>Help family members:</strong> Especially elderly relatives and young people who may be less aware of threats. Walk them through setting up a password manager, enabling MFA, and recognizing phishing. These conversations can prevent devastating losses for people you love.</li>
<li><strong>Share resources:</strong> Forward this course material to friends and colleagues. Share articles about current scams. Knowledge shared is protection multiplied.</li>
<li><strong>Lead by example:</strong> Demonstrate good security practices in your daily interactions. When colleagues see you being careful, they're more likely to adopt similar practices.</li>
<li><strong>Report scams:</strong> When you identify a scam, report it to relevant authorities and warn your community. In Kenya, report to the DCI cybercrime unit. In Nigeria, report to the EFCC. Sharing warnings on social media can protect hundreds of people.</li>
<li><strong>Create a family security plan:</strong> Discuss cybersecurity as a family. Establish rules for children's device usage, create shared passwords for family accounts, and designate a family "security point person" who handles incident response.</li>
</ul>

<h3>Staying Current</h3>
<p>The threat landscape evolves constantly. New scams, new malware, and new vulnerabilities appear daily. Stay informed:</p>
<ul>
<li><strong>Follow cybersecurity news:</strong> Sites like Krebs on Security (krebsonsecurity.com), The Hacker News (thehackernews.com), and BleepingComputer (bleepingcomputer.com) report on new threats and vulnerabilities in plain language. Check them weekly.</li>
<li><strong>Subscribe to security alerts:</strong> Many CERTs (Computer Emergency Response Teams) offer email alerts about critical vulnerabilities. The Kenya NCERT, Nigeria CERT, and South Africa CIS offer region-specific alerts.</li>
<li><strong>Join communities:</strong> Online forums and local meetups where security professionals and enthusiasts share knowledge. In Africa, organizations like the AfricaCERT and local ISACA chapters offer networking and learning opportunities.</li>
<li><strong>Take courses:</strong> Continue learning. Security certifications (CompTIA Security+, CEH, CISSP) provide structured knowledge and career advantages. Free resources like Cybrary, SANS Cyber Aces, and OWASP offer quality training.</li>
<li><strong>Follow security researchers on social media:</strong> Many researchers share real-time threat intelligence and practical advice on Twitter/X and LinkedIn.</li>
</ul>

<h3>Creating Your Personal Security Plan</h3>
<p>Document your personal security setup for consistency and recovery. A written plan ensures you don't forget critical steps during a crisis:</p>
<ol>
<li><strong>Account inventory:</strong> List all your important accounts — email, banking, mobile money, social media, work, cloud storage, cryptocurrency. Include the email address and MFA method for each.</li>
<li><strong>Security measures:</strong> For each account, document what security measures are enabled — MFA type (authenticator app, SMS, hardware key), password manager used, recovery options, and any special security settings.</li>
<li><strong>Device inventory:</strong> List all your devices — phones, laptops, tablets, smart home devices — and their security settings. Include OS versions, antivirus status, encryption status, and lock screen methods.</li>
<li><strong>Network information:</strong> Document your home network setup, including router model, admin password, Wi-Fi password, guest network name, and any IoT devices connected.</li>
<li><strong>Emergency contacts:</strong> List who to contact if compromised — IT department, bank fraud line, mobile provider customer service, police cybercrime unit, credit bureau. Include phone numbers and email addresses.</li>
<li><strong>Backup information:</strong> Where your backups are stored, how to access them, and how to restore from them. Test your restoration process periodically.</li>
<li><strong>Digital executor instructions:</strong> For your designated digital executor — how to access your accounts, what to do with your data, and your wishes for each account.</li>
</ol>
<p>Store this document securely — in your password manager, in a physical safe, or both. Update it quarterly or whenever you make significant changes to your security setup.</p>

<h3>The 30-Day Security Challenge</h3>
<p>Implementing everything at once can be overwhelming. Here's a structured approach to build your security practice over 30 days:</p>
<ul>
<li><strong>Day 1-3:</strong> Install a password manager and generate strong, unique passwords for your top 5 accounts (email, banking, social media, work, mobile money).</li>
<li><strong>Day 4-7:</strong> Enable MFA on your email and banking accounts. Set up an authenticator app.</li>
<li><strong>Day 8-10:</strong> Update your phone's security — enable biometric lock, update the OS, review app permissions, enable remote wipe.</li>
<li><strong>Day 11-14:</strong> Check haveibeenpwned.com, change compromised passwords, and enable MFA on social media accounts.</li>
<li><strong>Day 15-17:</strong> Secure your home network — change router defaults, create a guest network, check for firmware updates.</li>
<li><strong>Day 18-21:</strong> Set up mobile money security — SIM PIN, transaction alerts, transaction limits, change PIN to something strong.</li>
<li><strong>Day 22-25:</strong> Review browser and search engine privacy. Switch to DuckDuckGo, install uBlock Origin, clear old cookies and data.</li>
<li><strong>Day 26-28:</strong> Review social media privacy settings and old posts. Set up privacy-focused defaults.</li>
<li><strong>Day 29-30:</strong> Create your personal security plan document. Set calendar reminders for weekly, monthly, and quarterly security reviews.</li>
</ul>

<h3>Final Thoughts: Your Security Journey</h3>
<p>Cybersecurity is not a destination — it is a continuous journey. The threats will evolve, the technology will change, but the principles remain constant: be cautious, verify, use strong authentication, keep software updated, and maintain awareness. You don't need to be a security expert to be significantly more secure than the average person.</p>

<p>You now have the knowledge to protect yourself, your family, your finances, and your data. The question is not whether you can afford to practice cybersecurity — it is whether you can afford not to. Every day you go without basic protections, you are taking an unnecessary risk. The cost of prevention is always less than the cost of recovery.</p>

<p>Start today. Choose one action from this course and implement it within the next hour. Enable MFA on your email. Install a password manager. Change a weak password. Set up a SIM PIN. Then continue, one step at a time, building a security practice that becomes second nature. Small, consistent actions compound into robust protection over time.</p>

<p>Your digital safety is in your hands. Make it a priority — not just for yourself, but for everyone whose data and security depend on you.</p>

<h3>Key Takeaways</h3>
<ul>
<li>Cybersecurity is a mindset, not a product — assume breach, verify trust, use least privilege, and apply defense in depth. These principles guide every security decision.</li>
<li>Build daily, weekly, monthly, quarterly, and annual security routines into your habits. Consistency is more important than perfection.</li>
<li>Secure your home network and IoT devices — they are potential entry points for attackers that are often overlooked.</li>
<li>Plan for your digital legacy — designate a digital executor and document critical accounts. This protects your family as well as yourself.</li>
<li>Practice workplace cybersecurity — follow policies, report incidents, secure physical devices, and verify unusual requests. Your actions protect the entire organization.</li>
<li>Teach others and share what you know — cybersecurity is a community effort. The more people who are protected, the safer everyone is.</li>
<li>Stay current by following security news, joining communities, and continuing to learn. The threat landscape evolves — your knowledge should too.</li>
<li>Create and maintain a personal security plan — document your setup for consistency and recovery. Update it quarterly.</li>
<li>Start today — implement one security improvement within the next hour. Small actions, taken consistently, create robust protection over time.</li>
</ul>
`,
};

async function main() {
  console.log('Expanding Course 6: Cybersecurity & Online Safety lessons...\n');

  const course = await prisma.course.findUnique({ where: { slug: 'cybersecurity' } });
  if (!course) {
    console.error('Course with slug "cybersecurity" not found. Run seed-course6.ts first.');
    process.exit(1);
  }

  const lessons = await prisma.lesson.findMany({
    where: { courseId: course.id },
    orderBy: { order: 'asc' },
  });

  console.log(`Found ${lessons.length} lessons for course "${course.title}"\n`);

  for (const lesson of lessons) {
    const newContent = LESSON_CONTENTS[lesson.order];
    if (!newContent) {
      console.log(`  [SKIP] Lesson ${lesson.order}: No new content defined`);
      continue;
    }

    const oldWords = countWords(lesson.content || '');
    const newWords = countWords(newContent);

    await prisma.lesson.update({
      where: { id: lesson.id },
      data: { content: newContent.trim() },
    });

    console.log(`  Lesson ${lesson.order}: "${lesson.title}"`);
    console.log(`    Before: ${oldWords} words`);
    console.log(`    After:  ${newWords} words`);
    console.log('');
  }

  console.log('All 8 lessons expanded successfully!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

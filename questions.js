// ─────────────────────────────────────────────────────────────
//  SPOILERS! Every answer is in this file.
//  To add a question, copy a line in the right section and edit it.
//  "k" is a fact label: two questions with the same k never
//  appear in the same game, so one can't give away the other.
// ─────────────────────────────────────────────────────────────

// Round 1. Four options, faster is better.  [question, right, wrong, wrong, wrong, note, k]
const year = [
  ['Which country won the men’s football World Cup?', 'Spain', 'Argentina', 'France', 'England', 'Spain beat Argentina 1–0 after extra time.', 'wc-win'],
  ['Who won the World Cup Golden Boot?', 'Kylian Mbappé', 'Lionel Messi', 'Erling Haaland', 'Harry Kane', 'He scored 10 goals, two more than Messi.', 'wc-boot'],
  ['Milan shared the 2026 Winter Olympics with which other Italian town?', 'Cortina d’Ampezzo', 'Courmayeur', 'Sestriere', 'Turin', 'The Games were officially Milano Cortina 2026.', 'wo-host'],
  ['Who became the first man to run an official marathon in under two hours?', 'Sabastian Sawe', 'Eliud Kipchoge', 'Jacob Kiplimo', 'Mo Farah', 'He won the London Marathon in 1:59:30.', 'marathon'],
  ['Who won the 2025–26 Premier League?', 'Arsenal', 'Manchester City', 'Liverpool', 'Chelsea', 'It was their first title in 22 years.', 'pl'],
  ['Who became Formula 1 world champion?', 'Kimi Antonelli', 'Max Verstappen', 'Lando Norris', 'George Russell', 'At 20, he is the youngest champion ever.', 'f1'],
  ['Who won the women’s singles at Wimbledon?', 'Linda Noskova', 'Karolina Muchova', 'Iga Swiatek', 'Aryna Sabalenka', 'She beat fellow Czech Karolina Muchova in the final.', 'wim-w'],
  ['Who won the men’s singles at Wimbledon?', 'Jannik Sinner', 'Alexander Zverev', 'Carlos Alcaraz', 'Novak Djokovic', 'He beat Alexander Zverev to keep his title.', 'wim-m'],
  ['What did the Artemis II astronauts do in April?', 'Flew around the Moon', 'Landed on the Moon', 'Docked with the ISS', 'Orbited Mars', 'Four astronauts looped around the Moon and came home.', 'artemis'],
  ['Which national treasure turned 100 in May?', 'David Attenborough', 'Judi Dench', 'Michael Caine', 'Joan Collins', 'He was born on 8 May 1926.', 'attenborough'],
  ['Who won BBC Sports Personality of the Year?', 'Harry Kane', 'Luke Littler', 'Matt Weston', 'Jude Bellingham', 'The England captain also won the Ballon d’Or.', 'spoty'],
  ['Who won I’m a Celebrity… in December?', 'Wayne Rooney', 'Chloe Burrows', 'Leigh Francis', 'Harry Redknapp', 'Chloe Burrows and Leigh Francis made the final too.', 'imac'],
  ['Strictly champion Tabby Stoecker is an Olympic champion in which sport?', 'Skeleton', 'Curling', 'Snowboard cross', 'Figure skating', 'She danced with Mark Karmalita.', 'strictly'],
  ['Who joined The Great British Bake Off as a judge?', 'Nigella Lawson', 'Mary Berry', 'Nadiya Hussain', 'Delia Smith', 'She replaced Prue Leith.', 'bakeoff'],
  ['What was the Oxford Word of the Year?', 'Slopaganda', 'Doomerism', 'Microdrama', 'Post-literate', 'It means low-quality AI-made propaganda.', 'oxf'],
  ['What was the Collins Word of the Year?', 'Mogging', 'Maxxing', 'Vibe coding', 'Doomscrolling', 'It means outshining someone.', 'collins'],
  ['Which video game took a record $3.79 billion on its first day?', 'Grand Theft Auto VI', 'Red Dead Redemption 3', 'Resident Evil Requiem', 'Forza Horizon 6', 'It came out on 19 November.', 'gta'],
  ['Which city hosted the Commonwealth Games?', 'Glasgow', 'Birmingham', 'Edinburgh', 'Melbourne', 'Glasgow also hosted in 2014.', 'cg-host'],
  ['Finnie, the Commonwealth Games mascot, was what kind of animal?', 'A unicorn', 'A Highland cow', 'An otter', 'A stag', 'The horn is a traffic cone.', 'cg-mascot'],
  ['Where could you see August’s total solar eclipse?', 'Spain', 'Egypt', 'Japan', 'Brazil', 'It crossed Greenland, Iceland and Spain on 12 August.', 'eclipse'],
  ['Where did the Bayeux Tapestry go on show in September?', 'The British Museum', 'The V&A', 'The Tower of London', 'Westminster Abbey', 'It is on loan until July 2027.', 'bayeux'],
  ['Which team won Super Bowl LX?', 'Seattle Seahawks', 'New England Patriots', 'Kansas City Chiefs', 'Philadelphia Eagles', 'They beat the Patriots 29–13.', 'sb'],
  ['Who won Team GB’s first gold of the Winter Olympics?', 'Matt Weston', 'Marcus Wyatt', 'Huw Nightingale', 'Bruce Mouat', 'He won it in the skeleton.', 'weston'],
  ['Which horse won the Grand National?', 'I Am Maximus', 'Nick Rockett', 'Corach Rambler', 'Tiger Roll', 'He had also won it in 2024.', 'gn'],
  ['Which country won the men’s Six Nations?', 'France', 'Ireland', 'England', 'Scotland', 'France beat England 48–46 on the last day.', '6n'],
  ['Who won the World Darts Championship in January?', 'Luke Littler', 'Luke Humphries', 'Gian van Veen', 'Michael van Gerwen', 'He beat Gian van Veen 7–1 in the final.', 'darts'],
  ['Who beat Arsenal in the Champions League final?', 'Paris Saint-Germain', 'Real Madrid', 'Bayern Munich', 'Inter Milan', 'It went to penalties after a 1–1 draw.', 'cl'],
  ['Which London club were relegated from the Premier League?', 'West Ham', 'Tottenham Hotspur', 'Crystal Palace', 'Brentford', 'Spurs survived on the final day.', 'p14'],
  ['Who won the FA Cup?', 'Manchester City', 'Chelsea', 'Liverpool', 'Aston Villa', 'They beat Chelsea in the final.', 'fa'],
  ['Which singing star performed at the Winter Olympics opening ceremony?', 'Mariah Carey', 'Dua Lipa', 'Adele', 'Lady Gaga', 'Andrea Bocelli and Laura Pausini sang too.', 'p9'],
  ['Who climbed the Taipei 101 skyscraper without ropes, live on Netflix?', 'Alex Honnold', 'Alain Robert', 'Adam Ondra', 'Tom Cruise', 'The tower is 508 metres tall.', 'honnold'],
];

// Round 2. Type an answer. Lists run from obvious (first) to obscure (last): 5 tiers.
// Use | for other accepted spellings. y: true marks a 2026 question.
const rare = [
  { q: 'Name a team that played at the 2026 World Cup', y: true, k: 'r-wc', a: [
    ['England', 'Brazil', 'Argentina', 'Spain', 'France', 'Germany', 'United States|USA|America|US'],
    ['Scotland', 'Portugal', 'Mexico', 'Netherlands|Holland', 'Belgium', 'Canada', 'Japan'],
    ['Croatia', 'Morocco', 'Norway', 'Australia', 'Colombia', 'Uruguay', 'Switzerland', 'Senegal', 'Sweden', 'South Korea|Korea'],
    ['Ghana', 'Egypt', 'Turkey|Turkiye', 'Ivory Coast|Cote d Ivoire', 'Ecuador', 'South Africa', 'Austria', 'Iran', 'Saudi Arabia', 'New Zealand', 'Algeria', 'Tunisia', 'Czech Republic|Czechia', 'Qatar', 'Paraguay'],
    ['Haiti', 'Panama', 'Iraq', 'Jordan', 'Uzbekistan', 'Cape Verde|Cabo Verde', 'Curaçao|Curacao', 'DR Congo|Congo|Democratic Republic of the Congo|DRC', 'Bosnia and Herzegovina|Bosnia|Bosnia Herzegovina']] },
  { q: 'Name a country in the 2026 Eurovision grand final', y: true, k: 'r-euro', a: [
    ['United Kingdom|UK|Great Britain|Britain|GB', 'Bulgaria', 'Sweden'],
    ['Italy', 'France', 'Germany', 'Australia', 'Ukraine', 'Austria', 'Israel'],
    ['Norway', 'Greece', 'Finland', 'Denmark', 'Poland', 'Romania'],
    ['Belgium', 'Croatia', 'Cyprus', 'Malta', 'Czechia|Czech Republic'],
    ['Moldova', 'Albania', 'Serbia', 'Lithuania']] },
  { q: 'Name a sport from the 2026 Winter Olympics', y: true, k: 'r-wo', a: [
    ['Figure skating|Ice skating', 'Snowboarding|Snowboard|Snowboard cross'],
    ['Curling', 'Ice hockey|Hockey', 'Alpine skiing|Skiing|Downhill skiing|Downhill'],
    ['Bobsleigh|Bobsled', 'Skeleton', 'Ski jumping|Ski jump', 'Speed skating'],
    ['Luge', 'Cross-country skiing|Cross country', 'Freestyle skiing|Freestyle', 'Biathlon', 'Short track speed skating|Short track'],
    ['Nordic combined', 'Ski mountaineering|Skimo']] },
  { q: 'Name an act who had a UK number one single in 2026', y: true, k: 'r-no1', a: [
    ['Wham!|Wham|George Michael', 'Taylor Swift', 'Harry Styles'],
    ['Olivia Dean', 'Sam Fender', 'Elton John'],
    ['Raye', 'Ariana Grande', 'Olivia Rodrigo'],
    ['Djo'],
    ['Ella Langley', 'Sienna Spiro', 'Ashe', 'Jamie Miller']] },
  { q: 'Name a team on the 2026 Formula 1 grid', y: true, k: 'r-f1', a: [
    ['Ferrari', 'Mercedes'],
    ['McLaren', 'Red Bull|Red Bull Racing'],
    ['Aston Martin', 'Williams'],
    ['Alpine', 'Haas'],
    ['Audi', 'Cadillac', 'Racing Bulls|RB|Visa Cash App Racing Bulls|VCARB']] },
  { q: 'Name a host city (or area) from the 2026 World Cup', y: true, k: 'r-cities', a: [
    ['New York|New Jersey|New York New Jersey', 'Los Angeles|LA'],
    ['Miami', 'Mexico City', 'Toronto', 'Dallas'],
    ['Boston', 'San Francisco|San Francisco Bay Area|Santa Clara', 'Vancouver', 'Houston'],
    ['Atlanta', 'Seattle', 'Philadelphia'],
    ['Kansas City', 'Monterrey', 'Guadalajara']] },
  { q: 'Name a club from the 2025–26 Premier League', y: true, k: 'r-pl', a: [
    ['Arsenal', 'Liverpool', 'Manchester United|Man United|Man Utd|Man U', 'Manchester City|Man City', 'Chelsea'],
    ['Tottenham Hotspur|Tottenham|Spurs', 'Newcastle United|Newcastle', 'Everton', 'West Ham United|West Ham', 'Aston Villa|Villa'],
    ['Leeds United|Leeds', 'Crystal Palace|Palace', 'Brighton & Hove Albion|Brighton', 'Fulham', 'Nottingham Forest|Forest|Notts Forest'],
    ['Wolverhampton Wanderers|Wolves|Wolverhampton', 'Sunderland', 'Brentford'],
    ['Burnley', 'Bournemouth|AFC Bournemouth']] },
  { q: 'Name a sport from the 2026 Commonwealth Games', y: true, k: 'r-cg', a: [
    ['Athletics|Running|Track and field', 'Swimming'],
    ['Cycling|Track cycling', 'Gymnastics|Artistic gymnastics'],
    ['Boxing', 'Netball'],
    ['Weightlifting', 'Basketball|3x3 basketball'],
    ['Judo', 'Bowls|Lawn bowls']] },
  { q: 'Name a film nominated for Best Picture at the 2026 Oscars', y: true, k: 'r-oscars', a: [
    ['Sinners', 'One Battle After Another'],
    ['Hamnet', 'F1'],
    ['Marty Supreme', 'Frankenstein'],
    ['Bugonia'],
    ['Sentimental Value', 'Train Dreams', 'The Secret Agent']] },
  { q: 'Name an official James Bond film', k: 'r-bond', a: [
    ['Skyfall', 'Casino Royale', 'Goldfinger', 'No Time to Die'],
    ['Dr. No|Dr No|Doctor No', 'Spectre', 'GoldenEye', 'Quantum of Solace', 'Live and Let Die'],
    ['From Russia with Love', 'You Only Live Twice', 'Diamonds Are Forever', 'The Man with the Golden Gun', 'The Spy Who Loved Me', 'Die Another Day', 'Moonraker'],
    ['Thunderball', 'Octopussy', 'Tomorrow Never Dies', 'The World Is Not Enough', 'For Your Eyes Only', 'A View to a Kill'],
    ['On Her Majesty’s Secret Service', 'The Living Daylights', 'Licence to Kill|License to Kill']] },
  { q: 'Name a property on the standard UK Monopoly board', k: 'r-monopoly', a: [
    ['Mayfair', 'Park Lane', 'Old Kent Road'],
    ['Whitechapel Road|Whitechapel', 'Oxford Street', 'Regent Street', 'Trafalgar Square', 'Piccadilly', 'King’s Cross Station|Kings Cross'],
    ['Bond Street', 'Leicester Square', 'Fleet Street', 'Pall Mall', 'Strand', 'Euston Road'],
    ['Liverpool Street Station|Liverpool Street', 'Marylebone Station|Marylebone', 'Pentonville Road', 'The Angel, Islington|Angel|Angel Islington', 'Bow Street', 'Whitehall'],
    ['Vine Street', 'Marlborough Street', 'Northumberland Avenue', 'Coventry Street', 'Fenchurch Street Station|Fenchurch Street', 'Water Works', 'Electric Company']] },
  { q: 'Name a US state', k: 'r-states', a: [
    ['California', 'Texas', 'Florida', 'New York'],
    ['Alaska', 'Hawaii', 'Nevada', 'Washington', 'Georgia', 'Arizona', 'Colorado'],
    ['Ohio', 'Michigan', 'Illinois', 'Massachusetts', 'New Jersey', 'Virginia', 'Louisiana', 'Tennessee', 'Alabama', 'North Carolina', 'South Carolina', 'Oregon', 'Utah', 'Pennsylvania', 'Kansas', 'Kentucky', 'Mississippi'],
    ['New Mexico', 'Minnesota', 'Maine', 'Maryland', 'Missouri', 'Montana', 'Oklahoma', 'Wisconsin', 'Indiana', 'Connecticut', 'Iowa', 'Vermont', 'North Dakota', 'South Dakota', 'West Virginia'],
    ['Arkansas', 'Nebraska', 'Idaho', 'Wyoming', 'Delaware', 'Rhode Island', 'New Hampshire']] },
  { q: 'Name a chemical element', k: 'r-elements', a: [
    ['Oxygen', 'Hydrogen', 'Gold', 'Carbon', 'Helium', 'Iron', 'Silver'],
    ['Nitrogen', 'Copper', 'Lead', 'Zinc', 'Sodium', 'Neon', 'Calcium', 'Chlorine', 'Tin', 'Aluminium|Aluminum', 'Potassium', 'Magnesium', 'Lithium', 'Uranium', 'Mercury', 'Platinum'],
    ['Titanium', 'Nickel', 'Sulphur|Sulfur', 'Phosphorus', 'Silicon', 'Iodine', 'Fluorine', 'Argon', 'Krypton', 'Xenon', 'Radon', 'Plutonium', 'Cobalt', 'Boron', 'Beryllium', 'Radium', 'Chromium', 'Tungsten', 'Manganese', 'Arsenic', 'Bromine'],
    ['Caesium|Cesium', 'Barium', 'Strontium', 'Cadmium', 'Bismuth', 'Antimony', 'Gallium', 'Germanium', 'Selenium', 'Palladium', 'Vanadium', 'Zirconium', 'Einsteinium', 'Polonium', 'Thorium', 'Americium', 'Rubidium', 'Osmium', 'Iridium', 'Francium'],
    ['Scandium', 'Yttrium', 'Niobium', 'Molybdenum', 'Technetium', 'Ruthenium', 'Rhodium', 'Indium', 'Tellurium', 'Lanthanum', 'Cerium', 'Praseodymium', 'Neodymium', 'Promethium', 'Samarium', 'Europium', 'Gadolinium', 'Terbium', 'Dysprosium', 'Holmium', 'Erbium', 'Thulium', 'Ytterbium', 'Lutetium', 'Hafnium', 'Tantalum', 'Rhenium', 'Thallium', 'Astatine', 'Actinium', 'Protactinium', 'Neptunium', 'Curium', 'Berkelium', 'Californium', 'Fermium', 'Mendelevium', 'Nobelium', 'Lawrencium', 'Rutherfordium', 'Dubnium', 'Seaborgium', 'Bohrium', 'Hassium', 'Meitnerium', 'Darmstadtium', 'Roentgenium', 'Copernicium', 'Nihonium', 'Flerovium', 'Moscovium', 'Livermorium', 'Tennessine', 'Oganesson']] },
  { q: 'Name a country in Africa', k: 'r-africa', a: [
    ['South Africa', 'Egypt', 'Kenya', 'Nigeria', 'Morocco'],
    ['Ghana', 'Ethiopia', 'Uganda', 'Tanzania', 'Algeria', 'Tunisia', 'Zimbabwe', 'Madagascar'],
    ['Libya', 'Sudan', 'Somalia', 'Senegal', 'Cameroon', 'Rwanda', 'Zambia', 'Ivory Coast|Cote d Ivoire', 'Namibia', 'Botswana', 'Mali', 'DR Congo|Democratic Republic of the Congo|DRC', 'Gambia', 'Sierra Leone'],
    ['Angola', 'Mozambique', 'Malawi', 'Niger', 'Chad', 'Liberia', 'Mauritius', 'Republic of the Congo|Congo', 'Seychelles', 'Cape Verde|Cabo Verde', 'South Sudan', 'Burundi', 'Gabon'],
    ['Burkina Faso', 'Benin', 'Togo', 'Guinea', 'Guinea-Bissau', 'Equatorial Guinea', 'Central African Republic|CAR', 'Eritrea', 'Djibouti', 'Lesotho', 'Eswatini|Swaziland', 'Comoros', 'Mauritania', 'São Tomé and Príncipe|Sao Tome']] },
  { q: 'Name a Shakespeare play', k: 'r-shakespeare', a: [
    ['Romeo and Juliet', 'Hamlet', 'Macbeth'],
    ['A Midsummer Night’s Dream|Midsummer Nights Dream', 'Othello', 'King Lear|Lear', 'The Tempest', 'Twelfth Night', 'Julius Caesar', 'The Merchant of Venice'],
    ['Much Ado About Nothing', 'The Taming of the Shrew', 'Richard III|Richard 3', 'As You Like It', 'Henry V|Henry 5', 'Antony and Cleopatra|Anthony and Cleopatra'],
    ['The Winter’s Tale|Winters Tale', 'The Comedy of Errors', 'Measure for Measure', 'Richard II|Richard 2', 'Henry IV|Henry IV Part 1|Henry IV Part 2|Henry 4', 'Henry VIII|Henry 8', 'Coriolanus', 'The Merry Wives of Windsor|Merry Wives', 'All’s Well That Ends Well'],
    ['Titus Andronicus|Titus', 'Timon of Athens', 'Troilus and Cressida', 'Cymbeline', 'Pericles', 'King John', 'Henry VI|Henry VI Part 1|Henry VI Part 2|Henry VI Part 3|Henry 6', 'Love’s Labour’s Lost', 'The Two Gentlemen of Verona', 'The Two Noble Kinsmen']] },
];

// Round 3. The game picks four of these at random, so the round is different every time.
// [what happened, date]
const events = [
  ['Luke Littler plays the World Darts final', '2026-01-03'],
  ['The Traitors series 4 final airs', '2026-01-23'],
  ['The Winter Olympics open in Italy', '2026-02-06'],
  ['The BRIT Awards take place in Manchester', '2026-02-28'],
  ['The Oscars are handed out', '2026-03-15'],
  ['Artemis II blasts off for the Moon', '2026-04-01'],
  ['The London Marathon is run', '2026-04-26'],
  ['David Attenborough turns 100', '2026-05-08'],
  ['The Champions League final is played', '2026-05-30'],
  ['The World Cup kicks off in Mexico City', '2026-06-11'],
  ['The Wimbledon men’s final is played', '2026-07-12'],
  ['The Commonwealth Games open in Glasgow', '2026-07-23'],
  ['A total solar eclipse crosses Spain', '2026-08-12'],
  ['The Bayeux Tapestry goes on show in London', '2026-09-10'],
  ['A new series of The Celebrity Traitors begins', '2026-10-01'],
  ['The Formula 1 title is decided in Mexico City', '2026-11-01'],
  ['Grand Theft Auto VI is released', '2026-11-19'],
  ['I’m a Celebrity crowns its winner', '2026-12-07'],
  ['The Strictly Come Dancing final airs', '2026-12-19'],
];

// Round 4. Music, film and TV.  Same layout as Round 1.
const steal = [
  ['Which country won Eurovision?', 'Bulgaria', 'Israel', 'Romania', 'Australia', 'Dara won it with “Bangaranga”, Bulgaria’s first win.', 'euro'],
  ['What was the winning song at Eurovision called?', 'Bangaranga', 'Eclipse', 'Choke Me', 'Ya Ya Ya', 'Dara sang it for Bulgaria.', 'euro'],
  ['Who had the UK’s Christmas number one?', 'Wham!', 'Elton John', 'Mariah Carey', 'Kylie Minogue', '“Last Christmas” took it for a record third time.', 'xmas'],
  ['Who won four BRIT Awards in one night?', 'Olivia Dean', 'Raye', 'Lola Young', 'Lily Allen', 'She took Artist and Album of the Year.', 'brits'],
  ['Who sang the huge number one “Rein Me In” with Olivia Dean?', 'Sam Fender', 'Harry Styles', 'Dave', 'Lewis Capaldi', 'It won Song of the Year at the BRITs too.', 'rein'],
  ['Which film won Best Picture at the Oscars?', 'One Battle After Another', 'Sinners', 'Hamnet', 'Marty Supreme', 'It won six Oscars in all.', 'osc-pic'],
  ['Who won Best Actor at the Oscars?', 'Michael B. Jordan', 'Timothée Chalamet', 'Leonardo DiCaprio', 'Ethan Hawke', 'He played twins in Sinners.', 'osc-actor'],
  ['Jessie Buckley won the Best Actress Oscar for which film?', 'Hamnet', 'Bugonia', 'Sentimental Value', 'Song Sung Blue', 'She played Agnes Shakespeare.', 'osc-actress'],
  ['Who headlined the Super Bowl halftime show?', 'Bad Bunny', 'Kendrick Lamar', 'Taylor Swift', 'Rihanna', 'Lady Gaga and Ricky Martin joined him.', 'sbht'],
  ['Which 2026 film took the most money worldwide?', 'Spider-Man: Brand New Day', 'The Odyssey', 'Avengers: Doomsday', 'Toy Story 5', 'It had passed $2.5 billion by late December.', 'film-top'],
  ['Who directed The Odyssey?', 'Christopher Nolan', 'Ridley Scott', 'Denis Villeneuve', 'Steven Spielberg', 'It was the year’s second-biggest film.', 'odyssey'],
  ['The film Michael told the story of which star?', 'Michael Jackson', 'George Michael', 'Michael Caine', 'Michael Jordan', 'It took over $1 billion worldwide.', 'michael'],
  ['Who does Robert Downey Jr. play in Avengers: Doomsday?', 'Doctor Doom', 'Iron Man', 'Thanos', 'Galactus', 'The film opened on 18 December.', 'doom'],
  ['Which comedian was a winner of The Celebrity Traitors this autumn?', 'Romesh Ranganathan', 'Alan Carr', 'James Acaster', 'Joe Lycett', 'He won with Heartstopper’s Sebastian Croft.', 'celebtraitors'],
  ['Who headlined the World Cup final half-time show with Madonna and Shakira?', 'BTS', 'Blackpink', 'Rihanna', 'Ed Sheeran', 'It took place at the final in New Jersey.', 'wcht'],
  ['The BRIT Awards left London for the first time. Where did they go?', 'Manchester', 'Birmingham', 'Liverpool', 'Glasgow', 'They were held at Co-op Live.', 'brits-city'],
  ['Which KPop Demon Hunters song won an Oscar?', 'Golden', 'Soda Pop', 'Takedown', 'Your Idol', 'The film won Best Animated Feature too.', 'golden'],
  ['The Grammys’ Album of the Year was the first winner in which language?', 'Spanish', 'Korean', 'French', 'Portuguese', 'It was Bad Bunny’s Debí Tirar Más Fotos.', 'sbht'],
  ['Who gave her last BBC weather forecast on 1 April, after 28 years?', 'Carol Kirkwood', 'Louise Lear', 'Sarah Keith-Lucas', 'Helen Willetts', 'She signed off on BBC Breakfast.', 'kirkwood'],
  ['Who won the Oscar for Best Director?', 'Paul Thomas Anderson', 'Ryan Coogler', 'Chloé Zhao', 'Josh Safdie', 'He made One Battle After Another.', 'osc-dir'],
  ['Amy Madigan won an Oscar for her role in which horror film?', 'Weapons', 'Sinners', 'Frankenstein', 'The Conjuring: Last Rites', 'It was Best Supporting Actress.', 'weapons'],
  ['Who hosted the BRIT Awards?', 'Jack Whitehall', 'Maya Jama', 'Mo Gilligan', 'Roman Kemp', 'The show came from Manchester.', 'brits-host'],
  ['Who played 12 nights at Wembley Stadium in the summer?', 'Harry Styles', 'Coldplay', 'Taylor Swift', 'Oasis', 'That beat Coldplay’s run of 10.', 'styles'],
  ['Which K-pop group came back in March with the album Arirang?', 'BTS', 'Stray Kids', 'Seventeen', 'Blackpink', 'It went to number one in America.', 'bts'],
  ['Which Australian star came fourth at Eurovision, then reached the Strictly final?', 'Delta Goodrem', 'Kylie Minogue', 'Dannii Minogue', 'Natalie Imbruglia', 'She sang “Eclipse” in Vienna.', 'delta'],
  ['Which 2000s film got a hit sequel in 2026?', 'The Devil Wears Prada', 'Mean Girls', 'Bridget Jones’s Diary', 'Love Actually', 'The sequel came out 20 years after the original.', 'prada'],
];

// Round 5. Nearest number wins.  [question, answer, unit before, unit after, note, k]
const closest = [
  ['How many goals were scored at the 2026 World Cup?', 308, '', ' goals', 'That was across 104 matches.', 'c-goals'],
  ['What was the total attendance at the 2026 World Cup?', 6810966, '', ' people', 'The old record, from 1994, was about 3.6 million.', 'c-att'],
  ['How many points did the Eurovision winner score?', 516, '', ' points', 'Bulgaria won by 173 points.', 'euro'],
  ['How far from Earth did Artemis II get at its farthest point?', 252756, '', ' miles', 'No human had ever been farther.', 'c-artemis'],
  ['How much did the winners of The Traitors series 4 share in January?', 95750, '£', '', 'Rachel Duffy and Stephen Libby won.', 'c-traitors'],
  ['How much did The Celebrity Traitors winners share for charity?', 83000, '£', '', 'Romesh Ranganathan and Sebastian Croft won.', 'celebtraitors'],
  ['How many billion dollars did Grand Theft Auto VI take on its first day?', 3.79, '$', ' billion', 'The makers call it the biggest entertainment launch ever.', 'gta'],
  ['How many points did the Formula 1 champion finish on?', 442, '', ' points', 'Antonelli finished 101 clear of Verstappen.', 'f1'],
  ['How many medal events were there at the Winter Olympics?', 116, '', ' events', 'They were spread across 16 disciplines.', 'c-events'],
  ['How many gold medals did Australia win at the Commonwealth Games?', 70, '', ' golds', 'Australia won 171 medals in total.', 'c-aus'],
  ['How tall is Taipei 101, climbed without ropes in January?', 508, '', ' metres', 'Alex Honnold climbed it live on Netflix.', 'honnold'],
  ['By how many seconds did the London Marathon winner beat two hours?', 30, '', ' seconds', 'Sabastian Sawe ran 1:59:30.', 'marathon'],
  ['How many million US viewers watched the Super Bowl halftime show?', 128.2, '', ' million', 'Bad Bunny headlined.', 'sbht'],
  ['In which minute was the World Cup final’s winning goal scored?', 106, '', 'th minute', 'Ferran Torres scored it in extra time.', 'wc-goal'],
  ['How long is the Bayeux Tapestry?', 70, '', ' metres', 'It went on show at the British Museum in September.', 'bayeux'],
  ['How many countries took part in Eurovision 2026?', 35, '', ' countries', '25 of them made the grand final.', 'c-ctry'],
  ['How tall is the Sagrada Família’s newest and tallest tower?', 172.5, '', ' metres', 'It makes it the tallest church in the world.', 'p16'],
  ['How many World Cup goals has Kylian Mbappé now scored in his career?', 22, '', ' goals', 'That’s a men’s World Cup record.', 'wc-boot'],
  ['How many medals did Norway win at the Winter Olympics?', 41, '', ' medals', '18 of them were gold.', 'p8'],
  ['How many miles did Artemis II travel in total?', 695081, '', ' miles', 'That was a 10-day trip around the Moon and back.', 'c-artemis'],
];

// Round 7. No right answer: teams guess how the room splits.  [question, option A, option B]
const room = [
  ['New Year’s Eve: which would you choose?', 'Big night out', 'Sofa and snacks'],
  ['You can have one. Which is it?', 'Relive 2026', 'Skip to 2028'],
  ['Are you making a New Year’s resolution?', 'Yes', 'Not bothering'],
  ['Free trip around the Moon, leaving tomorrow?', 'Strap me in', 'No chance'],
  ['How do you like your fireworks?', 'Outside in the cold', 'On the TV'],
  ['When should the Christmas decorations come down?', 'By New Year’s Day', 'Twelfth Night'],
  ['What’s the better party food?', 'Sausage rolls', 'Cheese board'],
  ['In The Traitors, which would you rather be?', 'A Traitor', 'A Faithful'],
  ['It’s midnight. Do you know the words to Auld Lang Syne?', 'Every word', 'I mumble'],
  ['Which would you rather do in 2027?', 'Run a marathon', 'Dance on Strictly'],
  ['How will you spend New Year’s Day?', 'Out for a walk', 'Horizontal'],
  ['Which would you give up for all of January?', 'Chocolate', 'My phone after 9pm'],
  ['Are you still eating Christmas leftovers?', 'Yes, proudly', 'All gone'],
  ['Which would you rather win?', 'Bake Off', 'I’m a Celebrity'],
  ['Do you sing in the car?', 'Full concert', 'Never'],
  ['Pick a superpower for 2027', 'Invisibility', 'Teleporting'],
  ['Which holiday would you pick for 2027?', 'Beach', 'City break'],
  ['How do you watch a new series?', 'All in one go', 'One a week'],
  ['Pineapple on pizza?', 'Yes please', 'Never'],
  ['What’s the best seat at the cinema?', 'Right at the back', 'In the middle'],
];

// Round 8. True or false.  [statement, true/false, k]
const potato = [
  ['The 2026 World Cup had 48 teams', true, 'p1'],
  ['The World Cup final was played in Los Angeles', false, 'p2'],
  ['Scotland played at the 2026 World Cup', true, 'r-wc'],
  ['Wales played at the 2026 World Cup', false, 'r-wc'],
  ['Italy played at the 2026 World Cup', false, 'r-wc'],
  ['The UK came last at Eurovision', true, 'uk-euro'],
  ['The UK got zero points at Eurovision', false, 'uk-euro'],
  ['Australia finished in Eurovision’s top five', true, 'p3'],
  ['The Artemis II crew walked on the Moon', false, 'artemis'],
  ['Artemis II had a crew of four', true, 'p4'],
  ['Artemis II splashed down in the Atlantic', false, 'p5'],
  ['Glastonbury Festival took place in 2026', false, 'p6'],
  ['The 2026 BRIT Awards were held in London', false, 'brits-city'],
  ['The Winter Olympics ended before Valentine’s Day', false, 'p7'],
  ['Norway won the most golds at the Winter Olympics', true, 'p8'],
  ['Mariah Carey performed at the Winter Olympics opening ceremony', true, 'p9'],
  ['The Strictly champion also won Olympic gold in 2026', true, 'strictly'],
  ['Wayne Rooney came second on I’m a Celebrity', false, 'imac'],
  ['Prue Leith judged Bake Off in autumn 2026', false, 'bakeoff'],
  ['A Traitor won The Celebrity Traitors in 2026', false, 'celebtraitors'],
  ['Toy Story 6 came out in 2026', false, 'p10'],
  ['Sinners got a record 16 Oscar nominations', true, 'p11'],
  ['Sinners won Best Picture', false, 'osc-pic'],
  ['Grand Theft Auto VI launched on Nintendo Switch 2', false, 'p12'],
  ['August’s solar eclipse crossed Iceland', true, 'eclipse'],
  ['The 2026 Commonwealth Games had just 10 sports', true, 'p13'],
  ['England topped the Commonwealth Games medal table', false, 'c-aus'],
  ['“Human” was a Word of the Year in 2026', true, 'cambridge'],
  ['“Rage bait” was Oxford’s 2026 Word of the Year', false, 'oxf'],
  ['Arsenal won the 2026 Champions League', false, 'cl'],
  ['West Ham were relegated in 2026', true, 'p14'],
  ['Spurs were relegated in 2026', false, 'p14'],
  ['England beat France to finish third at the World Cup', true, 'wc-eng'],
  ['The Wimbledon women’s final was between two Czechs', true, 'wim-w'],
  ['Two men beat two hours at the 2026 London Marathon', true, 'marathon'],
  ['Harry Kane won the Ballon d’Or in 2026', true, 'spoty'],
  ['The UK version of The Traitors is filmed in Wales', false, 'p15'],
  ['David Attenborough was born the same year as Queen Elizabeth II', true, 'attenborough'],
  ['The Sagrada Família is in Madrid', false, 'p16'],
  ['The Bayeux Tapestry is about 7 metres long', false, 'bayeux'],
  ['Apple is older than Microsoft', false, 'apple'],
  ['Big Ben is really the name of the bell', true, 'p17'],
  ['Robert Burns wrote down Auld Lang Syne', true, 'p18'],
  ['“Auld lang syne” means “happy new year”', false, 'p18'],
  ['2027 is a leap year', false, 'p19'],
  ['2028 is a leap year', true, 'p19'],
  ['1 January 2027 is a Friday', true, 'p20'],
  ['Sydney reaches New Year before Tokyo', true, 'p21'],
  ['London reaches New Year before Paris', false, 'p22'],
  ['New York reaches New Year before London', false, 'p22'],
  ['In Spain, people eat 12 grapes at midnight', true, 'p23'],
  ['In Denmark, people smash plates on friends’ doorsteps for New Year', true, 'p24'],
  ['A teaspoon in the bottle keeps champagne fizzy', false, 'p25'],
  ['Real champagne must come from France', true, 'p25'],
  ['2026 was the Year of the Horse', true, 'p26'],
  ['2027 will be the Year of the Dragon', false, 'p26'],
  ['Hogmanay is the Scots word for New Year’s Eve', true, 'p27'],
  ['A normal year has 8,760 hours', true, 'p28'],
  ['January is named after Julius Caesar', false, 'p29'],
  ['London’s New Year fireworks go off by the London Eye', true, 'p30'],
];

// Round 9. Teams see the topic, bet, then answer.  [topic, question, right, wrong x3, note, k]
const allin = [
  ['Space', 'Which Apollo mission’s distance record did Artemis II break?', 'Apollo 13', 'Apollo 8', 'Apollo 11', 'Apollo 17', 'That record had stood since 1970.', 'a1'],
  ['The World Cup final', 'Who scored the winning goal?', 'Ferran Torres', 'Lamine Yamal', 'Mikel Merino', 'Nico Williams', 'He scored in the 106th minute.', 'wc-goal'],
  ['Eurovision', 'Which city hosted the 2026 contest?', 'Vienna', 'Basel', 'Malmö', 'Stockholm', 'Austria won in 2025, so Vienna hosted.', 'a2'],
  ['England at the World Cup', 'Where did England finish?', 'Third', 'Runners-up', 'Fourth', 'Quarter-finalists', 'They beat France 6–4 for third place.', 'wc-eng'],
  ['World Cup newcomers', 'Which of these played at their first World Cup?', 'Curaçao', 'Haiti', 'Panama', 'Iraq', 'Cape Verde, Jordan and Uzbekistan were new too.', 'a3'],
  ['Winter sports', 'Which sport was new at the 2026 Winter Olympics?', 'Ski mountaineering', 'Ice climbing', 'Bandy', 'Speed skiing', 'It had three medal events.', 'a4'],
  ['Mascots', 'Tina and Milo, the Winter Olympics mascots, were which animals?', 'Stoats', 'Foxes', 'Marmots', 'Ibex', 'They are brother and sister.', 'a5'],
  ['Christmas music', 'In which year was Wham!’s “Last Christmas” first released?', '1984', '1982', '1985', '1986', 'It took 39 years to become Christmas number one.', 'a6'],
  ['Words', 'What was the Cambridge Dictionary Word of the Year?', 'Human', 'Slop', 'Delulu', 'Parasocial', 'It was chosen because of the rise of AI.', 'cambridge'],
  ['The Oscars', 'Who hosted the 2026 ceremony?', 'Conan O’Brien', 'Jimmy Kimmel', 'Ricky Gervais', 'Tina Fey', 'It was his second year in a row.', 'a7'],
  ['Children’s books', 'Which character turned 100 in 2026?', 'Winnie-the-Pooh', 'Peter Rabbit', 'Paddington', 'The Very Hungry Caterpillar', 'The first book came out in 1926.', 'a8'],
  ['Technology', 'Which big birthday did Apple celebrate in April?', '50', '40', '45', '60', 'The company began on 1 April 1976.', 'apple'],
  ['Winter Olympics firsts', 'Which country won its first ever Winter Olympic medal, and it was gold?', 'Brazil', 'Jamaica', 'India', 'Mexico', 'Lucas Pinheiro Braathen won the giant slalom.', 'a9'],
  ['Formula 1', 'Which team does the world champion drive for?', 'Mercedes', 'Ferrari', 'McLaren', 'Red Bull', 'Mercedes won the team title too.', 'f1'],
  ['The London Marathon', 'Which country is record-breaker Sabastian Sawe from?', 'Kenya', 'Ethiopia', 'Uganda', 'Eritrea', 'He was the first to run an official marathon in under two hours.', 'marathon'],
  ['The Commonwealth Games', 'How many sports were on the programme in Glasgow?', '10', '8', '15', '19', 'It was a slimmed-down Games.', 'p13'],
  ['Astronauts', 'Artemis II carried three Americans and one astronaut from where?', 'Canada', 'Japan', 'Italy', 'The UK', 'Jeremy Hansen is from Canada.', 'a11'],
  ['European football', 'Which city hosted the men’s Champions League final?', 'Budapest', 'Munich', 'Istanbul', 'London', 'PSG beat Arsenal there on penalties.', 'a12'],
  ['The BRIT Awards', 'Who won Group of the Year?', 'Wolf Alice', 'Pulp', 'Wet Leg', 'The Last Dinner Party', 'The ceremony was in Manchester.', 'a10'],
];

// Round 6. Snap! Pictures appear one at a time; buzz on the right one.
// [question, right picture, five wrong pictures, note, k]
// Pictures: flag:xx = a flag, map:xx = a country outline, pic:name = a built-in drawing.
// To use your own, put photo.jpg in public/pics and write 'photo.jpg|Name to show'.
const snap = [
  ['Buzz for the flag of the men’s World Cup winners', 'flag:es', ['flag:co', 'flag:ec', 'flag:ro', 'flag:pt', 'flag:be'], 'Spain beat Argentina 1–0.', 'wc-win'],
  ['Buzz for the flag of the men’s World Cup runners-up', 'flag:ar', ['flag:uy', 'flag:gt', 'flag:hn', 'flag:gr', 'flag:sv'], 'Argentina lost to Spain in extra time.', 'wc-win'],
  ['Buzz for the flag of the country that won Eurovision', 'flag:bg', ['flag:hu', 'flag:it', 'flag:ro', 'flag:nl', 'flag:ir'], 'Dara won it for Bulgaria.', 'euro'],
  ['Buzz for the flag that topped the Winter Olympics medal table', 'flag:no', ['flag:is', 'flag:se', 'flag:fi', 'flag:dk', 'flag:gb'], 'Norway won 18 golds.', 'p8'],
  ['Buzz for the home flag of the first man to run an official marathon in under two hours', 'flag:ke', ['flag:et', 'flag:ug', 'flag:mw', 'flag:za', 'flag:tz'], 'Sabastian Sawe is from Kenya.', 'marathon'],
  ['Buzz for the home flag of the new Formula 1 world champion', 'flag:it', ['flag:ie', 'flag:mx', 'flag:hu', 'flag:fr', 'flag:bg'], 'Kimi Antonelli is from Italy.', 'f1'],
  ['Buzz for the home flag of the Wimbledon women’s champion', 'flag:cz', ['flag:pl', 'flag:sk', 'flag:si', 'flag:ph', 'flag:rs'], 'Linda Noskova is from Czechia.', 'wim-w'],
  ['Buzz for the first South American country to win a Winter Olympic medal', 'flag:br', ['flag:ar', 'flag:co', 'flag:cl', 'flag:pe', 'flag:py'], 'Brazil won gold in the giant slalom.', 'a9'],
  ['Buzz for the country that played at its first ever World Cup', 'flag:cw', ['flag:au', 'flag:nz', 'flag:ht', 'flag:pa', 'flag:gh'], 'Curaçao is the smallest nation ever to qualify.', 'a3'],
  ['Buzz for the home flag of Super Bowl halftime star Bad Bunny', 'flag:pr', ['flag:cu', 'flag:cl', 'flag:us', 'flag:pa', 'flag:lr'], 'He is from Puerto Rico.', 'sbht'],
  ['Buzz for the outline of the country that hosted the Winter Olympics', 'map:it', ['map:gr', 'map:hr', 'map:jp', 'map:nz', 'map:gb'], 'Italy hosted in Milan and Cortina.', 'wo-host'],
  ['Buzz for the outline of the island that saw August’s total eclipse', 'map:is', ['map:ie', 'map:cu', 'map:lk', 'map:mg', 'map:jm'], 'Iceland’s last one was in 1954.', 'eclipse'],
  ['Buzz for the outline of the country that hosted Eurovision', 'map:at', ['map:ch', 'map:cz', 'map:hu', 'map:de', 'map:pl'], 'Austria hosted it in Vienna.', 'a2'],
  ['Buzz for the animal that was the Commonwealth Games mascot', 'pic:unicorn', ['pic:horse-face', 'pic:ox', 'pic:deer', 'pic:ram', 'pic:lion'], 'Finnie was a unicorn with a traffic cone for a horn.', 'cg-mascot'],
  ['Buzz for 2026’s animal in the Chinese zodiac', 'pic:horse', ['pic:ox', 'pic:tiger', 'pic:rabbit', 'pic:dragon', 'pic:snake'], '2026 was the Year of the Horse.', 'p26'],
  ['Buzz for 2027’s animal in the Chinese zodiac', 'pic:goat', ['pic:monkey', 'pic:rooster', 'pic:pig', 'pic:rat', 'pic:dog'], '2027 is the Year of the Goat.', 'p26'],
  ['In Spain, people eat 12 of these at midnight on New Year’s Eve', 'pic:grapes', ['pic:cherries', 'pic:strawberry', 'pic:olive', 'pic:blueberries', 'pic:tangerine'], 'It’s one for each chime.', 'p23'],
  ['A famous storybook character turned 100 this year. Buzz for his animal', 'pic:bear', ['pic:rabbit', 'pic:fox', 'pic:duck', 'pic:mouse', 'pic:frog'], 'Winnie-the-Pooh was published in 1926.', 'a8'],
  ['Buzz for the thing you slide in the sport of curling', 'pic:curling-stone', ['pic:ice-skate', 'pic:sled', 'pic:skis', 'pic:ice-hockey', 'pic:snowboarder'], 'It’s a stone, made of granite.', 'n1'],
  ['Buzz for what the Artemis II crew flew around in April', 'pic:full-moon', ['pic:ringed-planet', 'pic:sun', 'pic:globe-showing-europe-africa', 'pic:star', 'pic:comet'], 'They looped around the Moon and came home.', 'artemis'],
  ['“Big Ben” is really the name of one of these', 'pic:bell', ['pic:mantelpiece-clock', 'pic:watch', 'pic:classical-building', 'pic:crown', 'pic:hourglass-done'], 'It’s the bell inside the clock tower.', 'p17'],
];

// ─────────────────────────────────────────────────────────────
//  More questions, grouped by topic. Same layouts as above, with
//  the topic first: film, music, geography, food, science, general.
// ─────────────────────────────────────────────────────────────
const TOPIC = new Map(); // question → topic, used to keep each game balanced
const add = (list, topic, rows) => rows.forEach(r => { list.push(r); TOPIC.set(r, topic); });

add(year, 'film', [
  ['Which became the first biopic to take $1 billion at the box office?', 'Michael', 'Bohemian Rhapsody', 'Elvis', 'Oppenheimer', 'It tells the story of Michael Jackson.', 'michael'],
  ['Which streaming service launched in the UK in March?', 'HBO Max', 'Disney+', 'Paramount+', 'Peacock', 'It arrived on 26 March.', 'hbo'],
  ['What kind of act won Britain’s Got Talent?', 'A farmers’ choir', 'A dog act', 'A magician', 'A ventriloquist', 'It was the Hawkstone Farmers Choir.', 'bgt'],
  ['Which singer won The Masked Singer in February?', 'Keisha Buchanan', 'Natalie Imbruglia', 'Charlie Simpson', 'Ne-Yo', 'She is one of the Sugababes.', 'masked'],
  ['Which actor was named as Richard Osman’s replacement on House of Games?', 'Michael Sheen', 'David Tennant', 'Stephen Mangan', 'Hugh Dennis', 'Osman announced he was leaving in March.', 'hog'],
  ['Which show topped Google’s trending TV searches in the UK?', 'Stranger Things', 'The Traitors', 'Bridgerton', 'Race Across the World', 'Its final episode came out on New Year’s Day.', 'st'],
  ['Who hosted the BAFTA Film Awards?', 'Alan Cumming', 'David Tennant', 'Graham Norton', 'Richard E. Grant', 'The ceremony was in February.', 'bafta-host'],
  ['Who was the surprise winner of Leading Actor at the BAFTAs?', 'Robert Aramayo', 'Timothée Chalamet', 'Leonardo DiCaprio', 'Michael B. Jordan', 'He won for the British film I Swear.', 'aramayo'],
]);
add(year, 'music', [
  ['Whose album Britpop became his 16th UK number one?', 'Robbie Williams', 'Liam Gallagher', 'Noel Gallagher', 'Damon Albarn', 'It went to number one in January.', 'britpop'],
  ['Glastonbury 2027 has booked Harry Styles, Billie Eilish, Sam Fender and which music legend?', 'Cher', 'Madonna', 'Kate Bush', 'Stevie Nicks', 'The festival took 2026 off.', 'glasto'],
  ['Which song led the UK’s biggest songs of the year up to the end of September?', 'Man I Need', 'Rein Me In', 'Ordinary', 'Golden', 'Olivia Dean had the top two songs.', 'man'],
  ['Who won the Mercury Prize?', 'Raye', 'Lola Young', 'Wolf Alice', 'Dave', 'She won for This Music May Contain Hope.', 'mercury'],
]);
add(year, 'science', [
  ['Veronika made headlines for using a stick to scratch her back. What animal is she?', 'A cow', 'A pig', 'A sheep', 'A donkey', 'She was the first cow known to use a tool this way.', 'cow'],
  ['Which spacecraft became the first to get one light-day from Earth?', 'Voyager 1', 'Voyager 2', 'New Horizons', 'Cassini', 'It launched in 1977.', 'voyager'],
  ['NASA’s new space telescope is named after which astronomer?', 'Nancy Grace Roman', 'Edwin Hubble', 'Carl Sagan', 'Vera Rubin', 'She is known as the “mother of Hubble”.', 'roman'],
  ['Scientists described a new species from the forests of Bolivia. What was it?', 'A small wild cat', 'A monkey', 'A fox', 'A bear', 'New wild cat species are extremely rare.', 'newcat'],
]);
add(year, 'geography', [
  ['Which Greek mountain became a World Heritage Site?', 'Mount Olympus', 'Mount Athos', 'Mount Ida', 'Mount Parnassus', 'It’s the mythical home of the gods.', 'olympus'],
  ['The D-Day beaches became a World Heritage Site. Which region of France are they in?', 'Normandy', 'Brittany', 'Provence', 'Burgundy', 'They were listed in July.', 'dday'],
  ['Which airport was named the world’s busiest for 2026, by number of seats?', 'Atlanta', 'Dubai', 'London Heathrow', 'Tokyo Haneda', 'Chicago O’Hare was second.', 'airport'],
  ['Which city topped the World’s Best Cities report?', 'London', 'New York', 'Tokyo', 'Barcelona', 'New York was the only US city in the top ten.', 'bestcity'],
  ['Which country got its first ever World Heritage Site?', 'South Sudan', 'Kenya', 'Egypt', 'Ethiopia', 'Comoros and São Tomé and Príncipe did too.', 'firstwhs'],
]);
add(year, 'food', [
  ['What were people doing if they were “fibremaxxing”?', 'Eating lots of fibre', 'Upgrading their broadband', 'Wearing only wool', 'Stretching before bed', 'The usual target is about 30g a day.', 'fibre'],
  ['What covers a viral “dotcake”?', 'Polka dots', 'Chocolate coins', 'Edible flowers', 'Popping candy', 'They became a hit bake on social media.', 'dotcake'],
  ['Which vegetable did Pinterest predict would be the star of 2026?', 'Cabbage', 'Kale', 'Beetroot', 'Courgette', '“Marry Me Cabbage” was one hit recipe.', 'cabbage'],
  ['Viral “frambled” eggs are a mix of scrambled and what?', 'Fried', 'Poached', 'Boiled', 'Baked', 'They’re made in one pan.', 'framble'],
  ['What is “boy kibble”?', 'Beef mince and rice', 'Cereal without milk', 'Crisps and dip', 'Peanut butter on toast', 'It’s a cheap high-protein bowl.', 'kibble'],
]);
add(year, 'general', [
  ['The Booker Prize went to which kind of novel for the first time?', 'Science fiction', 'Romance', 'Western', 'Crime', 'The End of Everything by M. John Harrison won.', 'booker'],
  ['What is the most popular name for baby girls in England and Wales?', 'Olivia', 'Amelia', 'Lily', 'Isla', 'It has been top for ten years in a row.', 'babyname'],
  ['“How to get rid of…” what? It was the UK’s top trending “how to” search on Google', 'Ants', 'Wasps', 'Mice', 'Slugs', 'How to watch the eclipse was popular too.', 'ants'],
]);

add(steal, 'film', [
  ['Which was the first film of 2026 to take $1 billion?', 'The Super Mario Galaxy Movie', 'Toy Story 5', 'The Odyssey', 'Project Hail Mary', 'Several others followed later in the year.', 'mario'],
  ['Who stars as the lone astronaut in Project Hail Mary?', 'Ryan Gosling', 'Ryan Reynolds', 'Matt Damon', 'Chris Pratt', 'It’s based on a book by Andy Weir.', 'hail'],
  ['Who plays Spider-Man in Brand New Day?', 'Tom Holland', 'Andrew Garfield', 'Tobey Maguire', 'Timothée Chalamet', 'It’s his fourth solo Spider-Man film.', 'film-top'],
  ['Margot Robbie and Jacob Elordi starred in which classic love story?', 'Wuthering Heights', 'Jane Eyre', 'Pride and Prejudice', 'Romeo and Juliet', 'It came out for Valentine’s Day.', 'wuther'],
  ['Who plays Miranda Priestly in The Devil Wears Prada 2?', 'Meryl Streep', 'Anne Hathaway', 'Emily Blunt', 'Glenn Close', 'All four original leads came back.', 'prada'],
  ['Sunrise on the Reaping is part of which film series?', 'The Hunger Games', 'Divergent', 'The Maze Runner', 'Twilight', 'It’s a prequel about Haymitch.', 'hunger'],
]);
add(steal, 'music', [
  ['Who made the album that went with the film Wuthering Heights?', 'Charli xcx', 'Lorde', 'Florence Welch', 'Billie Eilish', 'It followed her hit album Brat.', 'wuther'],
  ['Which cartoon band had a number one album with The Mountain?', 'Gorillaz', 'The Archies', 'Dethklok', 'Josie and the Pussycats', 'It was their third UK number one album.', 'gorillaz'],
]);

add(allin, 'geography', [
  ['Capital cities', 'What is the capital of Australia?', 'Canberra', 'Sydney', 'Melbourne', 'Perth', 'It was chosen as a compromise between Sydney and Melbourne.', 'g1'],
  ['Rivers', 'Which river flows through Vienna, Budapest and Belgrade?', 'The Danube', 'The Rhine', 'The Elbe', 'The Volga', 'It passes through ten countries.', 'g2'],
  ['The UK', 'Which is the UK’s largest lake by area?', 'Lough Neagh', 'Loch Lomond', 'Windermere', 'Loch Ness', 'It’s in Northern Ireland.', 'g3'],
  ['Flags', 'Which is the only country whose flag doesn’t have four sides?', 'Nepal', 'Bhutan', 'Switzerland', 'Qatar', 'It’s made of two stacked triangles.', 'g4'],
  ['Islands', 'Which is the world’s largest island?', 'Greenland', 'Madagascar', 'Borneo', 'New Guinea', 'Australia counts as a continent.', 'g5'],
]);
add(allin, 'food', [
  ['Cheese', 'Which country does halloumi come from?', 'Cyprus', 'Greece', 'Turkey', 'Malta', 'Its name is protected in Europe.', 'f1'],
  ['Spices', 'Which is the most expensive spice by weight?', 'Saffron', 'Vanilla', 'Cardamom', 'Cinnamon', 'It’s picked by hand from crocuses.', 'f2'],
  ['Cocktails', 'Which spirit goes in a mojito?', 'Rum', 'Gin', 'Vodka', 'Tequila', 'It comes from Cuba.', 'f3'],
  ['Pasta', 'Which pasta’s name means “little ears”?', 'Orecchiette', 'Farfalle', 'Conchiglie', 'Linguine', 'Farfalle means butterflies.', 'f4'],
  ['Baking', 'What makes a traditional sourdough loaf rise?', 'Wild yeast', 'Baking powder', 'Bicarbonate of soda', 'Egg whites', 'It lives in the starter.', 'f5'],
]);
add(allin, 'film', [
  ['Classic sitcoms', 'In which seaside town is Fawlty Towers set?', 'Torquay', 'Blackpool', 'Brighton', 'Bournemouth', 'Only 12 episodes were ever made.', 't1'],
  ['Film music', 'Who composed the music for Jaws?', 'John Williams', 'Hans Zimmer', 'Ennio Morricone', 'Danny Elfman', 'He also wrote the Star Wars theme.', 't2'],
  ['Soaps', 'EastEnders is set in which made-up London borough?', 'Walford', 'Weatherfield', 'Holby', 'Hollyoaks', 'Weatherfield is where Coronation Street is.', 't3'],
]);
add(allin, 'music', [
  ['Band names', 'Which band began life as the Quarrymen?', 'The Beatles', 'The Rolling Stones', 'The Who', 'The Kinks', 'John Lennon started them at school.', 'm1'],
  ['Eurovision history', 'ABBA won Eurovision with “Waterloo” in which British city?', 'Brighton', 'London', 'Harrogate', 'Birmingham', 'It was in 1974.', 'm2'],
]);
add(allin, 'science', [
  ['The human body', 'What is the body’s largest organ?', 'The skin', 'The liver', 'The lungs', 'The brain', 'The liver is the largest one inside you.', 's1'],
  ['Sea creatures', 'How many hearts does an octopus have?', 'Three', 'One', 'Two', 'Eight', 'Two of them pump blood to the gills.', 's2'],
]);

add(closest, 'geography', [
  ['How tall is Mount Everest?', 8849, '', ' metres', 'China and Nepal agreed that height in 2020.', 'c-everest'],
  ['How long is the River Thames?', 215, '', ' miles', 'It’s the longest river entirely in England.', 'c-thames'],
  ['How tall is the Eiffel Tower, including its aerial?', 330, '', ' metres', 'It grows a little in hot weather.', 'c-eiffel'],
  ['How many World Heritage Sites are there now?', 1273, '', ' sites', '25 were added in 2026.', 'c-whs'],
  ['How many stations are there on the London Underground?', 272, '', ' stations', 'More than half the track is above ground.', 'c-tube'],
]);
add(closest, 'food', [
  ['What number appears on a bottle of Heinz ketchup?', 57, '', '', 'Mr Heinz just liked the sound of it.', 'c-heinz'],
  ['How many normal bottles of champagne fit in a Nebuchadnezzar?', 20, '', ' bottles', 'That’s 15 litres.', 'c-neb'],
]);
add(closest, 'film', [
  ['How many episodes of Friends were made?', 236, '', ' episodes', 'It ran for ten series.', 'c-friends'],
  ['How long is the film Titanic?', 194, '', ' minutes', 'That’s 3 hours 14 minutes.', 'c-titanic'],
]);
add(closest, 'music', [
  ['How many weeks did “Rein Me In” spend at number one?', 23, '', ' weeks', 'It beat a record that had stood since 1953.', 'rein'],
  ['How long is Queen’s “Bohemian Rhapsody”?', 355, '', ' seconds', 'That’s 5 minutes 55 seconds.', 'c-bohrap'],
  ['How many keys are there on a standard piano?', 88, '', ' keys', '52 are white and 36 are black.', 'c-piano'],
]);
add(closest, 'science', [
  ['How many bones are there in an adult’s body?', 206, '', ' bones', 'Babies have more, and some join up later.', 'c-bones'],
  ['How many years had Voyager 1 been in space by the end of 2026?', 49, '', ' years', 'It launched in September 1977.', 'voyager'],
]);
add(closest, 'general', [
  ['How old was the winner of the 2026 Booker Prize?', 81, '', ' years old', 'M. John Harrison is the oldest winner ever.', 'booker'],
  ['How many steps do you climb to reach the Big Ben bell?', 334, '', ' steps', 'There’s no lift for visitors.', 'p17'],
]);

add(snap, 'food', [
  ['Buzz for the main ingredient in guacamole', 'pic:avocado', ['pic:lime', 'pic:kiwi-fruit', 'pic:cucumber', 'pic:broccoli', 'pic:pear'], 'It’s mashed avocado.', 'sn1'],
  ['Only one of these is a true nut, botanically. Buzz for it', 'pic:chestnut', ['pic:peanuts', 'pic:coconut', 'pic:olive', 'pic:avocado', 'pic:mango'], 'Peanuts are related to peas and beans.', 'sn2'],
  ['Buzz for the food named after an earl', 'pic:sandwich', ['pic:hamburger', 'pic:hot-dog', 'pic:pizza', 'pic:pancakes', 'pic:pie'], 'It was the Earl of Sandwich.', 'sn3'],
  ['Buzz for what you’d need to make viral “frambled” breakfasts', 'pic:egg', ['pic:cheese-wedge', 'pic:butter', 'pic:potato', 'pic:onion', 'pic:tomato'], 'They’re half fried, half scrambled eggs.', 'framble'],
  ['Buzz for the flag of the country famous for cheese fondue', 'flag:ch', ['flag:at', 'flag:dk', 'flag:no', 'flag:ge', 'flag:ca'], 'It’s Switzerland’s national dish.', 'sn4'],
]);
add(snap, 'film', [
  ['Buzz for the star of the film Jaws', 'pic:shark', ['pic:dolphin', 'pic:spouting-whale', 'pic:octopus', 'pic:crocodile', 'pic:squid'], 'The model shark was nicknamed Bruce.', 't2'],
  ['Buzz for the scariest creature in the first Jurassic Park', 'pic:t-rex', ['pic:sauropod', 'pic:crocodile', 'pic:dragon', 'pic:lizard', 'pic:mammoth'], 'The T. rex is on screen for about nine minutes.', 'sf1'],
  ['Buzz for the hero of the film Ratatouille', 'pic:rat', ['pic:mouse', 'pic:hamster', 'pic:rabbit', 'pic:raccoon', 'pic:chipmunk'], 'Remy is a rat who can cook.', 'sf2'],
  ['Buzz for the animal star of the film Babe', 'pic:pig', ['pic:ewe', 'pic:dog', 'pic:cow', 'pic:duck', 'pic:goat'], 'Babe is a pig who wants to herd sheep.', 'sf3'],
  ['Buzz for the creature behind 2026’s biggest film', 'pic:spider', ['pic:ant', 'pic:bat', 'pic:scorpion', 'pic:lady-beetle', 'pic:honeybee'], 'It was Spider-Man: Brand New Day.', 'film-top'],
]);
add(snap, 'music', [
  ['Buzz for the instrument Lisa Simpson plays', 'pic:saxophone', ['pic:trumpet', 'pic:violin', 'pic:guitar', 'pic:flute', 'pic:accordion'], 'She plays the baritone sax.', 'sm1'],
  ['Buzz for the instrument Ringo Starr played in the Beatles', 'pic:drum', ['pic:guitar', 'pic:trumpet', 'pic:violin', 'pic:musical-keyboard', 'pic:maracas'], 'He joined in 1962.', 'sm2'],
  ['Buzz for ABBA’s home flag', 'flag:se', ['flag:no', 'flag:dk', 'flag:fi', 'flag:is', 'flag:ch'], 'They won Eurovision for Sweden.', 'sm3'],
  ['Buzz for Kylie Minogue’s home flag', 'flag:au', ['flag:nz', 'flag:gb', 'flag:fj', 'flag:tv', 'flag:ck'], 'She was born in Melbourne.', 'sm4'],
]);
add(snap, 'geography', [
  ['Buzz for the outline of the country that’s home to Machu Picchu', 'map:pe', ['map:cl', 'map:co', 'map:ec', 'map:bo', 'map:uy'], 'It’s in Peru.', 'sg1'],
  ['Buzz for the outline of the country that’s home to the Taj Mahal', 'map:in', ['map:pk', 'map:lk', 'map:th', 'map:mm', 'map:vn'], 'It’s in Agra, India.', 'sg2'],
  ['Buzz for the outline of the country whose capital is Tokyo', 'map:jp', ['map:nz', 'map:ph', 'map:gb', 'map:it', 'map:id'], 'That’s Japan.', 'sg5'],
  ['Buzz for the flag of the country that’s home to the Great Sphinx', 'flag:eg', ['flag:iq', 'flag:ye', 'flag:sd', 'flag:jo', 'flag:sy'], 'It’s in Giza, Egypt.', 'sg3'],
  ['Easter Island belongs to one of these countries. Buzz for its flag', 'flag:cl', ['flag:pa', 'flag:cu', 'flag:cz', 'flag:pr', 'flag:lr'], 'It’s part of Chile, 2,000 miles away.', 'sg4'],
  ['Buzz for the famous statues of Easter Island', 'pic:moai', ['pic:statue-of-liberty', 'pic:mount-fuji', 'pic:tokyo-tower', 'pic:japanese-castle', 'pic:ferris-wheel'], 'They’re called moai.', 'sg4'],
]);
add(snap, 'science', [
  ['Buzz for the animal seen using a stick as a tool in 2026', 'pic:cow', ['pic:pig', 'pic:ewe', 'pic:goat', 'pic:horse', 'pic:donkey'], 'Veronika the cow used it to scratch her back.', 'cow'],
  ['Buzz for Saturn', 'pic:ringed-planet', ['pic:full-moon', 'pic:sun', 'pic:globe-showing-europe-africa', 'pic:comet', 'pic:star'], 'Its rings are mostly ice.', 'ss1'],
  ['Buzz for the creature with three hearts', 'pic:octopus', ['pic:jellyfish', 'pic:crab', 'pic:lobster', 'pic:shark', 'pic:snail'], 'It also has blue blood.', 's2'],
  ['Buzz for the only mammal that can truly fly', 'pic:bat', ['pic:eagle', 'pic:owl', 'pic:bird', 'pic:butterfly', 'pic:koala'], 'Flying squirrels only glide.', 'ss2'],
]);

add(rare, 'film', [
  { q: 'Name a film in 2026’s worldwide top ten', y: true, k: 'r-films', a: [
    ['Spider-Man: Brand New Day|Spider-Man|Spiderman', 'Avengers: Doomsday|Avengers'],
    ['Toy Story 5|Toy Story', 'The Odyssey'],
    ['Michael', 'The Super Mario Galaxy Movie|Super Mario Galaxy|Mario|Super Mario'],
    ['The Devil Wears Prada 2|Devil Wears Prada', 'The Hunger Games: Sunrise on the Reaping|Sunrise on the Reaping|Hunger Games'],
    ['Project Hail Mary', 'Pegasus 3']] },
  { q: 'Name a Pixar film', k: 'r-pixar', a: [
    ['Toy Story', 'Finding Nemo', 'Toy Story 5'],
    ['Monsters, Inc.|Monsters Inc|Monsters Incorporated', 'Up', 'Cars', 'The Incredibles|Incredibles', 'Toy Story 2', 'Toy Story 3', 'Toy Story 4', 'Inside Out'],
    ['Ratatouille', 'WALL-E|Walle|Wall E', 'Coco', 'Finding Dory', 'Inside Out 2', 'Brave', 'Incredibles 2'],
    ['A Bug’s Life|Bugs Life', 'Monsters University', 'Soul', 'Turning Red', 'Lightyear', 'Cars 2', 'Cars 3', 'Luca'],
    ['Onward', 'Elemental', 'The Good Dinosaur', 'Elio', 'Hoppers']] },
]);
add(rare, 'music', [
  { q: 'Name a Taylor Swift studio album released by the end of 2025', k: 'r-taylor', a: [
    ['1989', 'The Life of a Showgirl|Life of a Showgirl'],
    ['Red', 'Midnights', 'Fearless'],
    ['Reputation', 'Folklore', 'Lover'],
    ['The Tortured Poets Department|Tortured Poets Department|TTPD', 'Evermore'],
    ['Speak Now', 'Taylor Swift']] },
  { q: 'Name an ABBA song that was a UK number one', k: 'r-abba', a: [
    ['Dancing Queen', 'Waterloo'],
    ['Mamma Mia'],
    ['Super Trouper', 'Fernando'],
    ['The Winner Takes It All|Winner Takes It All', 'Take a Chance on Me'],
    ['Knowing Me, Knowing You|Knowing Me Knowing You', 'The Name of the Game']] },
]);
add(rare, 'food', [
  { q: 'Name a type of pasta', k: 'r-pasta', a: [
    ['Spaghetti', 'Penne', 'Macaroni'],
    ['Lasagne|Lasagna|Lasagne sheets', 'Fusilli', 'Tagliatelle', 'Ravioli', 'Linguine'],
    ['Farfalle|Bows|Bow ties', 'Rigatoni', 'Conchiglie|Shells|Pasta shells', 'Tortellini', 'Fettuccine', 'Orzo', 'Cannelloni', 'Gnocchi'],
    ['Pappardelle', 'Orecchiette', 'Vermicelli', 'Bucatini', 'Tortelloni', 'Angel hair|Capellini', 'Ditalini', 'Cavatappi', 'Rotini'],
    ['Paccheri', 'Trofie', 'Casarecce', 'Gemelli', 'Mafalda|Mafaldine', 'Agnolotti', 'Strozzapreti', 'Radiatori', 'Calamarata', 'Garganelli', 'Campanelle', 'Bigoli', 'Pici', 'Manicotti', 'Stelline', 'Ziti', 'Tagliolini', 'Cavatelli', 'Mezzelune', 'Cappelletti']] },
  { q: 'Name a fruit', k: 'r-fruit', a: [
    ['Apple', 'Banana', 'Orange', 'Strawberry'],
    ['Pear', 'Grape|Grapes', 'Raspberry', 'Lemon', 'Lime', 'Pineapple', 'Mango', 'Cherry', 'Peach', 'Blueberry', 'Kiwi|Kiwi fruit', 'Plum', 'Melon', 'Watermelon'],
    ['Blackberry', 'Grapefruit', 'Satsuma', 'Tangerine', 'Clementine', 'Nectarine', 'Apricot', 'Coconut', 'Pomegranate', 'Passion fruit', 'Papaya', 'Tomato', 'Avocado', 'Fig'],
    ['Lychee', 'Dragon fruit', 'Cranberry', 'Blackcurrant', 'Gooseberry', 'Date', 'Olive', 'Guava', 'Redcurrant', 'Mandarin', 'Star fruit', 'Honeydew', 'Cantaloupe', 'Cucumber', 'Pumpkin'],
    ['Quince', 'Persimmon|Sharon fruit', 'Kumquat', 'Durian', 'Physalis', 'Damson', 'Loganberry', 'Rambutan', 'Mangosteen', 'Jackfruit', 'Elderberry', 'Mulberry', 'Pomelo', 'Tamarind', 'Plantain', 'Yuzu', 'Greengage', 'Boysenberry', 'Medlar', 'Sloe', 'Tayberry', 'Bilberry', 'Loquat', 'Breadfruit', 'Acai', 'Ugli fruit']] },
]);
add(rare, 'geography', [
  { q: 'Name a capital city in Europe', k: 'r-capitals', a: [
    ['London', 'Paris', 'Rome', 'Madrid', 'Berlin'],
    ['Lisbon', 'Dublin', 'Athens', 'Amsterdam', 'Vienna', 'Prague', 'Brussels', 'Edinburgh', 'Cardiff'],
    ['Budapest', 'Warsaw', 'Copenhagen', 'Stockholm', 'Oslo', 'Helsinki', 'Moscow', 'Reykjavik', 'Belfast'],
    ['Bern|Berne', 'Kyiv|Kiev', 'Bucharest', 'Sofia', 'Zagreb', 'Belgrade', 'Riga', 'Tallinn', 'Vilnius', 'Luxembourg|Luxembourg City', 'Monaco', 'Valletta', 'Vatican City'],
    ['Bratislava', 'Ljubljana', 'Sarajevo', 'Skopje', 'Tirana', 'Podgorica', 'Pristina', 'Minsk', 'Chisinau', 'Andorra la Vella', 'San Marino', 'Vaduz', 'Nicosia', 'Tbilisi', 'Yerevan', 'Baku', 'Ankara']] },
  { q: 'Name a country in South America', k: 'r-samerica', a: [
    ['Brazil', 'Argentina'],
    ['Peru', 'Chile', 'Colombia'],
    ['Venezuela', 'Bolivia', 'Ecuador'],
    ['Uruguay', 'Paraguay'],
    ['Guyana', 'Suriname']] },
]);

add(events, 'film', [
  ['The BAFTA Film Awards are held', '2026-02-22'],
  ['HBO Max launches in the UK', '2026-03-26'],
  ['The Devil Wears Prada 2 opens in cinemas', '2026-05-01'],
  ['Toy Story 5 opens in cinemas', '2026-06-19'],
  ['The Odyssey opens in cinemas', '2026-07-17'],
  ['Spider-Man: Brand New Day opens in cinemas', '2026-07-31'],
  ['Avengers: Doomsday opens in cinemas', '2026-12-18'],
  ['The Bake Off final airs', '2026-11-24'],
]);
add(events, 'music', [
  ['The Eurovision final takes place in Vienna', '2026-05-16'],
  ['The Mercury Prize is awarded', '2026-10-22'],
]);
add(events, 'science', [['NASA launches its Roman space telescope', '2026-08-30']]);
add(events, 'general', [['The Booker Prize is awarded', '2026-11-09']]);

add(potato, 'geography', [
  ['The capital of Australia is Sydney', false, 'g1'],
  ['The River Danube flows through Paris', false, 'g2'],
  ['Africa has more than 50 countries', true, 'q1'],
  ['Iceland is bigger than the island of Ireland', true, 'q2'],
  ['Edinburgh is further west than Bristol', true, 'q3'],
  ['Istanbul is in both Europe and Asia', true, 'q4'],
  ['The River Thames is longer than the Severn', false, 'c-thames'],
  ['London’s Tube has more than 250 stations', true, 'c-tube'],
]);
add(potato, 'food', [
  ['Halloumi comes from Cyprus', true, 'f1'],
  ['A tomato is a fruit, botanically', true, 'r-fruit'],
  ['A banana is a berry, botanically', true, 'r-fruit'],
  ['Caesar salad is named after Julius Caesar', false, 'q5'],
  ['Hawaiian pizza was invented in Hawaii', false, 'q6'],
  ['The Bakewell pudding comes from Yorkshire', false, 'q7'],
  ['Sealed honey can last for thousands of years', true, 'q8'],
  ['There’s cocoa powder in white chocolate', false, 'q9'],
  ['“Fibremaxxing” means cutting out bread', false, 'fibre'],
]);
add(potato, 'film', [
  ['Coronation Street is older than EastEnders', true, 'q10'],
  ['Tom Hanks is the voice of Buzz Lightyear', false, 'q11'],
  ['Christopher Nolan directed The Odyssey', true, 'odyssey'],
  ['HBO Max launched in the UK in 2026', true, 'hbo'],
  ['Only Fools and Horses is set in Peckham', true, 'q12'],
  ['A new James Bond film came out in 2026', false, 'q13'],
  ['Fawlty Towers ran for more than 50 episodes', false, 't1'],
  ['Meryl Streep came back for The Devil Wears Prada 2', true, 'prada'],
]);
add(potato, 'music', [
  ['ABBA won Eurovision for Norway', false, 'sm3'],
  ['Adele was born in Manchester', false, 'q14'],
  ['Raye won the 2026 Mercury Prize', true, 'mercury'],
  ['The Beatles came from Liverpool', true, 'm1'],
  ['A standard piano has 88 keys', true, 'c-piano'],
  ['“Bohemian Rhapsody” is under four minutes long', false, 'c-bohrap'],
]);
add(potato, 'science', [
  ['An octopus has three hearts', true, 's2'],
  ['Voyager 1 left Earth in the 1970s', true, 'voyager'],
  ['Venus is the closest planet to the Sun', false, 'q15'],
  ['Goldfish only have a three-second memory', false, 'q16'],
  ['Bats are blind', false, 'ss2'],
  ['Lightning never strikes the same place twice', false, 'q17'],
  ['Spiders have eight legs', true, 'q18'],
  ['Adults have more bones than babies', false, 'c-bones'],
]);
add(potato, 'general', [
  ['The 2026 Booker Prize went to its oldest ever winner', true, 'booker'],
  ['Olivia is the top girls’ name in England and Wales', true, 'babyname'],
]);

// ─────────────────────────────────────────────────────────────
//  General questions that aren't tied to 2026.
// ─────────────────────────────────────────────────────────────
add(steal, 'sport', [
  ['How many players does a rugby union team have on the pitch?', '15', '13', '11', '12', 'Rugby league has 13.', ''],
  ['What do you call three strikes in a row in ten-pin bowling?', 'A turkey', 'A hat-trick', 'An eagle', 'A full house', 'Twelve in a row is a perfect game.', ''],
  ['Which country has won the most men’s football World Cups?', 'Brazil', 'Germany', 'Italy', 'Argentina', 'They have won it five times.', ''],
  ['Which snooker ball is worth the most points?', 'Black', 'Pink', 'Blue', 'Brown', 'It’s worth seven.', ''],
  ['In golf, what is one shot under par called?', 'A birdie', 'An eagle', 'A bogey', 'An albatross', 'An eagle is two under.', ''],
  ['In which sport could you perform a slam dunk?', 'Basketball', 'Volleyball', 'Netball', 'Water polo', 'The hoop is 10 feet high.', ''],
]);
add(steal, 'science', [
  ['Which element has the symbol Au?', 'Gold', 'Silver', 'Aluminium', 'Argon', 'It comes from the Latin “aurum”.', ''],
  ['Which is the largest animal ever to have lived?', 'Blue whale', 'African elephant', 'T. rex', 'Megalodon', 'Its heart alone weighs about as much as a piano.', ''],
  ['What does a barometer measure?', 'Air pressure', 'Wind speed', 'Humidity', 'Rainfall', 'It helps to forecast the weather.', ''],
  ['What is a baby kangaroo called?', 'A joey', 'A kit', 'A cub', 'A pup', 'It’s about the size of a jelly bean at birth.', ''],
  ['Which gas do plants take in to make food?', 'Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen', 'They give out oxygen.', ''],
  ['Which company makes the PlayStation?', 'Sony', 'Nintendo', 'Microsoft', 'Sega', 'The first one came out in Japan in 1994.', ''],
]);
add(steal, 'geography', [
  ['What is the capital of Canada?', 'Ottawa', 'Toronto', 'Vancouver', 'Montreal', 'Toronto is the biggest city.', ''],
  ['Which country has the longest coastline?', 'Canada', 'Australia', 'Russia', 'Indonesia', 'It has tens of thousands of islands.', ''],
  ['Mount Kilimanjaro is in which country?', 'Tanzania', 'Kenya', 'Uganda', 'Ethiopia', 'It’s the highest mountain in Africa.', ''],
  ['Which is the highest mountain in Wales?', 'Yr Wyddfa (Snowdon)', 'Pen y Fan', 'Cadair Idris', 'Tryfan', 'It’s 1,085 metres high.', ''],
  ['Which US state is Las Vegas in?', 'Nevada', 'Arizona', 'California', 'Utah', 'Its capital is Carson City.', ''],
  ['Which is the world’s largest ocean?', 'The Pacific', 'The Atlantic', 'The Indian', 'The Arctic', 'It’s bigger than all the land on Earth.', ''],
]);
add(steal, 'food', [
  ['What is hummus mainly made from?', 'Chickpeas', 'Lentils', 'Butter beans', 'Aubergine', 'Tahini, lemon and garlic go in too.', ''],
  ['Which nut is used to make marzipan?', 'Almonds', 'Walnuts', 'Hazelnuts', 'Cashews', 'It’s mixed with sugar.', ''],
  ['Which pastry is used for profiteroles?', 'Choux', 'Filo', 'Puff', 'Shortcrust', 'Éclairs use it too.', ''],
  ['Which fruit is dried to make a prune?', 'Plum', 'Grape', 'Fig', 'Date', 'Dried grapes are raisins.', ''],
  ['What gives Earl Grey tea its flavour?', 'Bergamot', 'Lavender', 'Jasmine', 'Lemongrass', 'It’s a type of citrus fruit.', ''],
  ['What is tofu made from?', 'Soya beans', 'Rice', 'Chickpeas', 'Mushrooms', 'It’s also called bean curd.', ''],
]);
add(steal, 'general', [
  ['Who wrote Frankenstein?', 'Mary Shelley', 'Bram Stoker', 'Jane Austen', 'Charlotte Brontë', 'She began it when she was 18.', ''],
  ['How many sides does a 50p coin have?', '7', '6', '8', '9', 'A 20p has seven too.', ''],
  ['Who painted the Mona Lisa?', 'Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Botticelli', 'She hangs in the Louvre in Paris.', ''],
  ['What colour is an aeroplane’s “black box”?', 'Orange', 'Black', 'Yellow', 'Red', 'That makes it easier to find.', ''],
  ['How many dots are there on a pair of dice?', '42', '36', '40', '48', 'Each one has 21.', ''],
  ['In which year did the Titanic sink?', '1912', '1905', '1918', '1923', 'It was on its first voyage.', ''],
]);
add(steal, 'film', [
  ['What is the pub in Coronation Street called?', 'The Rovers Return', 'The Queen Vic', 'The Woolpack', 'The Nag’s Head', 'The Woolpack is in Emmerdale.', ''],
  ['Who directed E.T.?', 'Steven Spielberg', 'George Lucas', 'James Cameron', 'Ridley Scott', 'It came out in 1982.', ''],
]);
add(steal, 'music', [
  ['Which band had a hit with “Wonderwall”?', 'Oasis', 'Blur', 'Pulp', 'The Verve', 'It came out in 1995.', ''],
  ['How many strings does a violin have?', '4', '5', '6', '8', 'They’re tuned G, D, A and E.', ''],
]);

add(allin, 'general', [
  ['Kings and queens', 'Who was on the throne just before Elizabeth II?', 'George VI', 'Edward VIII', 'George V', 'Edward VII', 'He was her father.', ''],
  ['Art', 'Who painted The Starry Night?', 'Vincent van Gogh', 'Claude Monet', 'Paul Cézanne', 'Pablo Picasso', 'He painted it in 1889.', ''],
  ['Books', 'Who wrote Nineteen Eighty-Four?', 'George Orwell', 'Aldous Huxley', 'Ray Bradbury', 'H. G. Wells', 'It was published in 1949.', ''],
  ['Myths', 'Who was the Greek god of the sea?', 'Poseidon', 'Zeus', 'Hades', 'Apollo', 'The Romans called him Neptune.', ''],
  ['Board games', 'How many squares are there on a chessboard?', '64', '48', '72', '81', 'It’s eight by eight.', ''],
  ['Banknotes', 'Which writer is on the Bank of England’s plastic £10 note?', 'Jane Austen', 'Charles Dickens', 'William Shakespeare', 'Agatha Christie', 'It came out in 2017.', ''],
]);
add(allin, 'film', [
  ['Friends', 'What is the coffee shop in Friends called?', 'Central Perk', 'Café Nervosa', 'Monk’s Café', 'Luke’s Diner', 'Café Nervosa is in Frasier.', ''],
  ['Disney', 'What is the name of the villain in The Lion King?', 'Scar', 'Jafar', 'Shere Khan', 'Gaston', 'Jeremy Irons did his voice in 1994.', ''],
  ['James Bond', 'Who played Bond in GoldenEye?', 'Pierce Brosnan', 'Timothy Dalton', 'Daniel Craig', 'Roger Moore', 'It was the first of his four films.', ''],
]);
add(allin, 'music', [
  ['Rock bands', 'Who is the guitarist in Queen?', 'Brian May', 'Roger Taylor', 'John Deacon', 'Jimmy Page', 'He also has a PhD in astrophysics.', ''],
  ['The Spice Girls', 'Who was Sporty Spice?', 'Melanie C', 'Melanie B', 'Emma Bunton', 'Geri Halliwell', '“Wannabe” came out in 1996.', ''],
]);
add(allin, 'science', [
  ['The planets', 'Which planet has the shortest day?', 'Jupiter', 'Mercury', 'Earth', 'Mars', 'It lasts just under ten hours.', ''],
  ['Bones', 'Where is the smallest bone in your body?', 'The ear', 'The nose', 'The hand', 'The foot', 'It’s called the stirrup.', ''],
  ['Animal groups', 'What do you call a group of crows?', 'A murder', 'A parliament', 'A gaggle', 'A charm', 'A parliament is a group of owls.', ''],
]);
add(allin, 'geography', [
  ['City names', 'Which city used to be called Constantinople?', 'Istanbul', 'Athens', 'Cairo', 'Jerusalem', 'Before that, it was Byzantium.', 'q4'],
  ['Tiny countries', 'Which is the smallest country in the world?', 'Vatican City', 'Monaco', 'San Marino', 'Malta', 'It’s inside Rome.', ''],
]);
add(allin, 'food', [
  ['Desserts', 'Which country does tiramisu come from?', 'Italy', 'Spain', 'France', 'Portugal', 'Its name means “pick me up”.', ''],
  ['Wine', 'Which country does Rioja come from?', 'Spain', 'Portugal', 'Argentina', 'Italy', 'It’s mostly made from Tempranillo grapes.', ''],
]);

add(closest, 'food', [
  ['How many millilitres are there in a British pint?', 568, '', ' ml', 'An American pint is only 473 ml.', ''],
  ['How many calories are there in one gram of fat?', 9, '', ' calories', 'Sugar has about four.', ''],
  ['A recipe says 350° Fahrenheit. What is that in Celsius?', 177, '', '°C', 'Most people round it to 180°C.', ''],
]);
add(closest, 'general', [
  ['How many tiles are there in an English Scrabble set?', 100, '', ' tiles', 'Two of them are blank.', ''],
  ['How many years did Queen Elizabeth II reign?', 70, '', ' years', 'It’s the longest reign in British history.', ''],
  ['How many days was Lady Jane Grey queen?', 9, '', ' days', 'It was in July 1553.', ''],
  ['How many dominoes are there in a standard set?', 28, '', ' dominoes', 'The highest is the double six.', ''],
]);
add(closest, 'film', [
  ['How long was The Lord of the Rings: The Return of the King in cinemas?', 201, '', ' minutes', 'It won 11 Oscars.', ''],
  ['How many official James Bond films had been made by the end of 2026?', 25, '', ' films', 'The latest was No Time to Die.', 'q13'],
]);
add(closest, 'science', [
  ['How many minutes does sunlight take to reach Earth?', 8.3, '', ' minutes', 'It travels about 93 million miles.', ''],
  ['How many teeth does an adult have, including wisdom teeth?', 32, '', ' teeth', 'Children have 20.', ''],
]);
add(closest, 'geography', [
  ['How tall is Ben Nevis?', 1345, '', ' metres', 'It’s the highest mountain in the UK.', ''],
  ['How many countries are in the United Nations?', 193, '', ' countries', 'South Sudan was the latest to join, in 2011.', ''],
]);
add(closest, 'music', [['How many strings does a full-size concert harp have?', 47, '', ' strings', 'It has seven pedals too.', '']]);

add(snap, 'general', [
  ['Buzz for the bird that stood for the Greek goddess Athena', 'pic:owl', ['pic:eagle', 'pic:peacock', 'pic:swan', 'pic:dove', 'pic:parrot'], 'That’s why owls are seen as wise.', ''],
  ['Buzz for what a lepidopterist studies', 'pic:butterfly', ['pic:honeybee', 'pic:spider', 'pic:lady-beetle', 'pic:snail', 'pic:bird'], 'They study butterflies and moths.', ''],
]);

add(rare, 'science', [
  { q: 'Name a planet or dwarf planet in our solar system', k: 'r-planets', a: [
    ['Earth', 'Mars'], ['Jupiter', 'Saturn', 'Venus'], ['Mercury', 'Neptune', 'Pluto'], ['Uranus'], ['Ceres', 'Eris', 'Haumea', 'Makemake']] },
  { q: 'Name a bone in the human body', k: 'r-bones', a: [
    ['Skull|Cranium', 'Rib|Ribs', 'Spine|Backbone|Vertebra|Vertebrae', 'Femur|Thigh bone'],
    ['Kneecap|Patella', 'Collarbone|Clavicle', 'Pelvis|Hip|Hip bone', 'Jaw|Jawbone|Mandible', 'Shin|Shin bone|Tibia', 'Shoulder blade|Scapula'],
    ['Fibula', 'Humerus|Funny bone', 'Radius', 'Ulna', 'Sternum|Breastbone', 'Coccyx|Tailbone'],
    ['Metatarsal|Metatarsals', 'Metacarpal|Metacarpals', 'Phalanges|Phalanx|Finger bone', 'Carpal|Carpals', 'Tarsal|Tarsals', 'Sacrum', 'Heel bone|Calcaneus', 'Stirrup|Stapes', 'Cheekbone|Zygomatic', 'Atlas'],
    ['Anvil|Incus', 'Hammer|Malleus', 'Scaphoid', 'Hyoid', 'Talus|Ankle bone', 'Maxilla', 'Sphenoid', 'Ethmoid', 'Vomer', 'Lunate', 'Hamate', 'Capitate', 'Pisiform', 'Trapezium', 'Trapezoid', 'Triquetral', 'Navicular', 'Cuboid', 'Cuneiform', 'Ilium', 'Ischium', 'Pubis', 'Occipital', 'Parietal', 'Temporal', 'Frontal', 'Lacrimal', 'Palatine', 'Axis']] },
]);
add(rare, 'food', [
  { q: 'Name a herb or spice', k: 'r-herbs', a: [
    ['Basil', 'Parsley', 'Mint', 'Pepper|Black pepper', 'Cinnamon'],
    ['Coriander|Cilantro', 'Rosemary', 'Thyme', 'Oregano', 'Chilli|Chili|Chilli powder', 'Garlic', 'Ginger', 'Paprika', 'Cumin', 'Turmeric', 'Sage'],
    ['Nutmeg', 'Chives', 'Dill', 'Bay|Bay leaf|Bay leaves', 'Cloves|Clove', 'Saffron', 'Cardamom', 'Vanilla', 'Cayenne|Cayenne pepper', 'Fennel|Fennel seed', 'Tarragon'],
    ['Star anise', 'Marjoram', 'Allspice', 'Mustard|Mustard seed', 'Lemongrass', 'Caraway|Caraway seed', 'Fenugreek', 'Lavender', 'Mace', 'Aniseed|Anise'],
    ['Sumac', 'Chervil', 'Juniper|Juniper berries', 'Lovage', 'Asafoetida', 'Nigella|Nigella seed|Onion seed', 'Galangal', 'Borage', 'Sorrel', 'Savory', 'Hyssop', 'Szechuan pepper|Sichuan pepper', 'Annatto', 'Curry leaf|Curry leaves', 'Tamarind', 'Wasabi', 'Horseradish', 'Sesame|Sesame seed', 'Zaatar']] },
]);
add(rare, 'general', [
  { q: 'Name a children’s book by Roald Dahl', k: 'r-dahl', a: [
    ['Charlie and the Chocolate Factory', 'Matilda', 'The BFG|BFG|The Big Friendly Giant'],
    ['James and the Giant Peach', 'The Twits|Twits', 'Fantastic Mr Fox|Fantastic Mr. Fox', 'The Witches|Witches'],
    ['George’s Marvellous Medicine|Georges Marvelous Medicine', 'Danny, the Champion of the World|Danny the Champion of the World', 'Revolting Rhymes'],
    ['Charlie and the Great Glass Elevator', 'Esio Trot', 'The Enormous Crocodile', 'The Giraffe and the Pelly and Me', 'The Magic Finger'],
    ['Dirty Beasts', 'The Minpins|Minpins|Billy and the Minpins', 'The Vicar of Nibbleswicke', 'Rhyme Stew', 'The Gremlins']] },
  { q: 'Name a breed of dog', k: 'r-dogs', a: [
    ['Labrador|Labrador Retriever', 'Poodle', 'Pug', 'Golden Retriever', 'German Shepherd|Alsatian'],
    ['Dalmatian', 'Bulldog|English Bulldog', 'Beagle', 'Chihuahua', 'Dachshund|Sausage dog', 'Husky|Siberian Husky', 'Cocker Spaniel|Spaniel', 'Border Collie|Collie', 'Greyhound', 'Jack Russell|Jack Russell Terrier', 'Rottweiler', 'French Bulldog', 'Corgi', 'Boxer'],
    ['Great Dane', 'Shih Tzu', 'Yorkshire Terrier|Yorkie', 'Whippet', 'Springer Spaniel|English Springer Spaniel', 'Dobermann|Doberman', 'Staffordshire Bull Terrier|Staffie', 'St Bernard|Saint Bernard', 'West Highland Terrier|Westie|West Highland White Terrier', 'Border Terrier', 'Pomeranian', 'Mastiff', 'Cavalier King Charles Spaniel|King Charles Spaniel', 'Old English Sheepdog'],
    ['Basset Hound', 'Bichon Frise', 'Akita', 'Schnauzer', 'Chow Chow', 'Shar Pei', 'Maltese', 'Pointer', 'Weimaraner', 'Vizsla', 'Lurcher', 'Afghan Hound', 'Irish Wolfhound', 'Red Setter|Irish Setter', 'Malamute|Alaskan Malamute', 'Newfoundland', 'Scottish Terrier|Scottie', 'Samoyed', 'Pekingese', 'Rhodesian Ridgeback', 'Airedale|Airedale Terrier', 'Bull Terrier|English Bull Terrier'],
    ['Affenpinscher', 'Basenji', 'Bloodhound', 'Borzoi', 'Saluki', 'Papillon', 'Lhasa Apso', 'Leonberger', 'Komondor', 'Puli', 'Shiba Inu', 'Cane Corso', 'Bedlington Terrier', 'Dandie Dinmont|Dandie Dinmont Terrier', 'Norfolk Terrier', 'Norwich Terrier', 'Cairn Terrier', 'Lakeland Terrier', 'Keeshond', 'Otterhound', 'Bernese Mountain Dog|Bernese', 'Portuguese Water Dog', 'Xoloitzcuintli', 'Boston Terrier', 'Lagotto Romagnolo|Lagotto', 'Tibetan Terrier', 'Tibetan Mastiff', 'Shetland Sheepdog|Sheltie', 'Kerry Blue Terrier|Kerry Blue', 'Deerhound|Scottish Deerhound', 'Sealyham Terrier']] },
]);

// In Order, part two: famous moments from history. [what happened, year]
const history = [];
add(history, 'sport', [['The first modern Olympics are held in Athens', '1896'], ['The first football World Cup is played', '1930'], ['England win the men’s World Cup', '1966'], ['The first London Marathon is run', '1981'], ['London hosts the Olympics for a third time', '2012']]);
add(history, 'film', [['Coronation Street begins', '1960'], ['Jaws comes out', '1975'], ['The first Star Wars film comes out', '1977'], ['EastEnders begins', '1985'], ['The first Toy Story comes out', '1995'], ['The first Harry Potter film comes out', '2001'], ['Strictly Come Dancing begins', '2004']]);
add(history, 'music', [['The Beatles release their first single, “Love Me Do”', '1962'], ['The first Glastonbury Festival is held', '1970'], ['ABBA win Eurovision', '1974'], ['Live Aid takes place', '1985'], ['The Spice Girls release “Wannabe”', '1996'], ['Adele releases her album 21', '2011']]);
add(history, 'science', [['The telephone is patented', '1876'], ['Alexander Fleming discovers penicillin', '1928'], ['Humans first walk on the Moon', '1969'], ['The Hubble telescope is launched', '1990'], ['Dolly the sheep is born', '1996'], ['The first iPhone goes on sale', '2007']]);
add(history, 'geography', [['The Suez Canal opens', '1869'], ['The Eiffel Tower opens', '1889'], ['The Empire State Building opens', '1931'], ['Mount Everest is climbed for the first time', '1953'], ['Sydney Opera House opens', '1973'], ['The Berlin Wall falls', '1989'], ['The Channel Tunnel opens', '1994']]);
add(history, 'food', [['Coca-Cola is invented', '1886'], ['Sliced bread goes on sale for the first time', '1928'], ['The first Starbucks opens', '1971'], ['The UK’s first McDonald’s opens', '1974'], ['The Great British Bake Off begins', '2010']]);
add(history, 'general', [['The Battle of Hastings', '1066'], ['The Great Fire of London', '1666'], ['The London Underground opens', '1863'], ['The Titanic sinks', '1912'], ['Elizabeth II is crowned', '1953'], ['The first National Lottery draw', '1994'], ['The first Harry Potter book is published', '1997']]);

add(potato, 'sport', [
  ['A rugby league team has 13 players', true, ''], ['The highest normal break in snooker is 155', false, ''], ['In tennis, 40–40 is called deuce', true, ''], ['The Olympic flag has six rings', false, '']]);
add(potato, 'geography', [
  ['Alaska is the largest US state', true, ''], ['The River Nile is in South America', false, ''], ['Wales has more sheep than people', true, ''], ['You can see the Great Wall of China from the Moon', false, '']]);
add(potato, 'food', [
  ['Peanuts grow underground', true, ''], ['Tequila is made from a cactus', false, ''], ['The first carrots people grew were orange', false, ''], ['Raisins are dried grapes', true, '']]);
add(potato, 'film', [
  ['The Simpsons live in Springfield', true, ''], ['Darth Vader says the exact words “Luke, I am your father”', false, ''], ['Daniel Craig played James Bond in five films', true, ''], ['The Queen Vic is the pub in Emmerdale', false, '']]);
add(potato, 'music', [
  ['Freddie Mercury was born in Zanzibar', true, ''], ['Elton John’s name at birth was Reginald', true, ''], ['Oasis come from Liverpool', false, ''], ['There were six Spice Girls', false, '']]);
add(potato, 'science', [
  ['Sharks are mammals', false, ''], ['A day on Venus is longer than its year', true, ''], ['Sound travels faster than light', false, ''], ['Water is made of hydrogen and oxygen', true, '']]);
add(potato, 'general', [
  ['Henry VIII had eight wives', false, ''], ['A group of owls is called a parliament', true, ''], ['The Titanic sank on its first voyage', true, ''], ['Shakespeare wrote Frankenstein', false, '']]);

// ─────────────────────────────────────────────────────────────
//  Snap! questions that use YOUR pictures. Each set needs its six
//  images in public/pics (jpg, jpeg, png or webp), named as below.
//  A set switches on by itself once all six are there.
// ─────────────────────────────────────────────────────────────
const photoSets = [
  { topic: 'film', pics: { 'one-battle-after-another': 'One Battle After Another', sinners: 'Sinners', hamnet: 'Hamnet', 'marty-supreme': 'Marty Supreme', 'the-odyssey': 'The Odyssey', 'project-hail-mary': 'Project Hail Mary' }, qs: [
    ['Buzz for the film that won Best Picture at the 2026 Oscars', 'one-battle-after-another', 'It won six Oscars.', 'osc-pic'],
    ['Buzz for the film about Shakespeare’s family', 'hamnet', 'Hamnet was the name of his son.', 'osc-actress'],
    ['Buzz for the film based on an ancient Greek poem', 'the-odyssey', 'Homer’s poem is nearly 3,000 years old.', 'odyssey'],
    ['Buzz for the film where a teacher wakes up alone on a spaceship', 'project-hail-mary', 'Ryan Gosling plays the teacher.', 'hail']] },
  { topic: 'film', pics: { 'michael-b-jordan': 'Michael B. Jordan', 'tom-holland': 'Tom Holland', 'ryan-gosling': 'Ryan Gosling', 'timothee-chalamet': 'Timothée Chalamet', 'leonardo-dicaprio': 'Leonardo DiCaprio', 'robert-downey-jr': 'Robert Downey Jr.' }, qs: [
    ['Buzz for the winner of Best Actor at the 2026 Oscars', 'michael-b-jordan', 'He won for playing twins in Sinners.', 'osc-actor'],
    ['Buzz for the actor who plays Spider-Man', 'tom-holland', 'He first played him in 2016.', 'film-top'],
    ['Buzz for the actor who plays Doctor Doom', 'robert-downey-jr', 'He used to play Iron Man.', 'doom'],
    ['Buzz for the actor who played Ken in Barbie', 'ryan-gosling', 'He sang “I’m Just Ken”.', 'hail']] },
  { topic: 'music', pics: { raye: 'Raye', 'olivia-dean': 'Olivia Dean', 'charli-xcx': 'Charli xcx', 'taylor-swift': 'Taylor Swift', adele: 'Adele', 'dua-lipa': 'Dua Lipa' }, qs: [
    ['Buzz for the winner of the 2026 Mercury Prize', 'raye', 'She won for This Music May Contain Hope.', 'mercury'],
    ['Buzz for the singer who won four BRIT Awards in 2026', 'olivia-dean', 'She won Album of the Year.', 'brits'],
    ['Buzz for the singer who made the album Brat', 'charli-xcx', 'It turned the summer of 2024 lime green.', 'wuther'],
    ['Buzz for the singer whose albums include 19, 21, 25 and 30', 'adele', 'Each title is her age when she was writing it.', '']] },
  { topic: 'film', pics: { 'nigella-lawson': 'Nigella Lawson', 'mary-berry': 'Mary Berry', 'prue-leith': 'Prue Leith', 'claudia-winkleman': 'Claudia Winkleman', 'tess-daly': 'Tess Daly', 'alison-hammond': 'Alison Hammond' }, qs: [
    ['Buzz for Bake Off’s newest judge', 'nigella-lawson', 'She joined in 2026.', 'bakeoff'],
    ['Buzz for the host of The Traitors', 'claudia-winkleman', 'She hosts it from a Scottish castle.', ''],
    ['Buzz for one of Bake Off’s two original judges', 'mary-berry', 'The other was Paul Hollywood.', 'bakeoff']] },
  { topic: 'geography', pics: { 'sagrada-familia': 'The Sagrada Família', petra: 'Petra', 'machu-picchu': 'Machu Picchu', 'taj-mahal': 'The Taj Mahal', 'christ-the-redeemer': 'Christ the Redeemer', 'angkor-wat': 'Angkor Wat' }, qs: [
    ['Buzz for the landmark in Barcelona', 'sagrada-familia', 'It has been under construction since 1882.', 'p16'],
    ['Buzz for the landmark in Jordan', 'petra', 'Its buildings are carved into the rock.', ''],
    ['Buzz for the landmark in Cambodia', 'angkor-wat', 'It’s on the national flag.', ''],
    ['Buzz for the landmark in Brazil', 'christ-the-redeemer', 'It looks over Rio de Janeiro.', '']] },
  { topic: 'food', pics: { paella: 'Paella', ramen: 'Ramen', moussaka: 'Moussaka', pierogi: 'Pierogi', 'jollof-rice': 'Jollof rice', poutine: 'Poutine' }, qs: [
    ['Buzz for the famous dish from Canada', 'poutine', 'It’s chips, gravy and cheese curds.', ''],
    ['Buzz for the famous dish from Poland', 'pierogi', 'They’re filled dumplings.', ''],
    ['Buzz for the famous dish from West Africa', 'jollof-rice', 'Ghana and Nigeria argue over whose is best.', ''],
    ['Buzz for the famous dish from Greece', 'moussaka', 'It’s made with layers of aubergine.', '']] },
];

// Topics for the original questions above, by fact label.
const LABELS = {
  sport: 'wc-win wc-boot wo-host marathon pl f1 wim-w wim-m spoty cg-host cg-mascot sb weston gn 6n darts cl p14 fa honnold wc-goal wc-eng a3 a4 a5 a9 p13 a12 c-goals c-att c-events c-aus p8 n1 r-wc r-wo r-f1 r-cities r-pl r-cg p1 p2 p7',
  music: 'p9 euro xmas brits rein sbht wcht brits-city golden brits-host styles bts delta a2 a6 a10 c-ctry r-euro r-no1 uk-euro p3 p6',
  film: 'imac strictly bakeoff osc-pic osc-actor osc-actress osc-dir film-top odyssey michael doom celebtraitors kirkwood weapons prada a7 c-traitors r-oscars r-bond p10 p11 p15',
  science: 'artemis gta eclipse a1 a11 apple c-artemis r-elements p4 p5 p12',
  geography: 'p16 r-states r-africa p21 p22',
  food: 'p23 p25',
  general: 'attenborough oxf collins bayeux cambridge a8 p26 p17 r-monopoly r-shakespeare p18 p19 p20 p24 p27 p28 p29 p30',
};
const KEY = { year: 6, steal: 6, allin: 7, closest: 5, snap: 4, potato: 2 }, byLabel = {};
for (const t in LABELS) LABELS[t].split(' ').forEach(k => { byLabel[k] = t; });
const EVENTS = ['sport', 'film', 'sport', 'music', 'film', 'science', 'sport', 'general', 'sport', 'sport', 'sport', 'sport', 'science', 'general', 'film', 'sport', 'science', 'film', 'film'];
const LISTS = { year, rare, steal, closest, snap, potato, allin };
for (const n in LISTS) for (const q of LISTS[n]) if (!TOPIC.has(q)) TOPIC.set(q, byLabel[n === 'rare' ? q.k : q[KEY[n]]] || 'general');
events.forEach((e, i) => { if (!TOPIC.has(e)) TOPIC.set(e, EVENTS[i]); });

module.exports = { TOPIC, history, photoSets, snap, year, rare, events, steal, closest, room, potato, allin };

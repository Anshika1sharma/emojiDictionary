const emojis = [
    {
        id: 1,
        emoji:"😀",
        name : "Grinning Face",
        description :"Joy,Happiness,Contentment,Good Mood,Humor"
    },
    {
        id: 2,
        emoji:"🥹",
        name : "Face Holding Back Tears",
        description :"The 🥹 emoji, which shows a slightly smiling face with tears in its eyes, can express various emotions such as gratitude, emotion, or pride. At the same time, anger or rage can also be the reason why tears can hardly be held back"
    },
    {
        id: 3,
        emoji:"😂",
        name : "Face With Tears of Joy",
        description :"The 😂 emoji, which represents a laughing face with tears of joy, expresses that you can barely hold yourself on the chair with laughter."
    },
    {
        id: 4,
        emoji:"🥰",
        name : "Smiling face with smiling eyes and three hearts",
        description :"This adorable 🥰 emoji represents a smiling face surrounded by hearts, embodying infatuation and romance. It's perfect for expressing affection, love and romantic affairs of the heart while floating on cloud nine."
    },
    {
        id:5,
        emoji:"😰",
        name: "Face With Open Mouth & Cold Sweat",
        description:"Smiley with a blue forehead is shocked and worried. Cold sweat is dripping from the forehead and the mouth is open, dumbfounded. Sweating due to physical or mental stress."
    },
    {
        id:6,
        emoji:"😠",
        name: "Angry Face",
        description:"Smiley is upset, angry, and totally furious. Reaction to something unfavorable or a sign of rejection. You had better keep out of the person's way."
    },
    {
        id:7,
        emoji:"🤗",
        name: "	Hugging Face",
        description:"Smiley with red cheeks is stretching out its hands toward you. Wants to hug you. It's an open and cordial gesture and an expression of warmth and friendliness."
    },
    {
        id:8,
        emoji:"❤️‍🩹",
        name: "Healing Heart",
        description:"The heart has a bandage on it. A sign that it has been injured and is healing. Indicates coping with grief or loss. Perhaps a relationship has broken up, a love has gone unfulfilled, or a loved one has passed away."
    },
    {
        id:9,
        emoji:"💔",
        name: "Broken Heart",
        description:"I am desperately unhappy! The broken red heart expresses sadness and suffering. Someone is love sick at the moment."
    },
    {
        id:10,
        emoji:"💖",
        name: "Sparkling Heart",
        description:"You are simply great! A sparkling heart means someone is doting on you. Persistence will be rewarded now!"
    },
    {
        id:11,
        emoji:"❤️‍🔥",
        name: "Heart on fire",
        description:"My heart is on fire for you! Somebody sparked our heart or we are burning for something. We're full of enthusiasm, we're catching fire. Expression of strong love with a lot of passion."
    },
    {
        id:12,
        emoji:"😭",
        name: "Loudly Crying Face",
        description:"A face crying violently 😭 symbolizes despair and inconsolability, while the tears flow from the eyes like a waterfall. It represents feelings of sadness, pain, or defeat, and is sometimes used in ironic contexts."
    },
    {
    id:13,
    emoji:"😎",
    name:"Smiling Face With Sunglasses",
    description:"Cool, confident, or relaxed. Often used to show appreciation, swag, or a carefree attitude."
},
{
    id:14,
    emoji:"😇",
    name:"Smiling Face With Halo",
    description:"Represents innocence, angelic behavior, good deeds, or playful sarcasm about being 'too good'."
},
{
    id:15,
    emoji:"🤔",
    name:"Thinking Face",
    description:"Used to show deep thought, skepticism, curiosity, or confusion."
},
{
    id:16,
    emoji:"😴",
    name:"Sleeping Face",
    description:"Represents being tired, sleepy, or bored. Often used to express 'good night'."
},
{
    id:17,
    emoji:"🤯",
    name:"Exploding Head",
    description:"Mind-blowing moment, shock, surprise, or being overwhelmed by information."
},
{
    id:18,
    emoji:"😳",
    name:"Flushed Face",
    description:"Represents embarrassment, shyness, awkwardness, or being caught off guard."
},
{
    id:19,
    emoji:"😜",
    name:"Winking Face With Tongue",
    description:"Silly, playful, joking, or teasing tone. Shows lighthearted fun."
},
{
    id:20,
    emoji:"🤩",
    name:"Star-Struck",
    description:"Amazement or admiration. Used to show excitement, fandom, or being impressed."
},
{
    id:21,
    emoji:"😐",
    name:"Neutral Face",
    description:"Represents lack of expression, mild dissatisfaction, or indifference."
},
{
    id:22,
    emoji:"😒",
    name:"Unamused Face",
    description:"Annoyance, irritation, or disappointment. Used when something isn't funny or impressive."
},
{
    id:23,
    emoji:"🤒",
    name:"Face With Thermometer",
    description:"Indicates sickness, fever, or not feeling well."
},
{
    id:24,
    emoji:"🤮",
    name:"Face Vomiting",
    description:"Represents disgust, physical sickness, or extremely unpleasant reactions."
},
{
    id:25,
    emoji:"🤐",
    name:"Zipper-Mouth Face",
    description:"Represents secrecy, keeping quiet, or refusing to speak on a topic."
},
{
    id:26,
    emoji:"😬",
    name:"Grimacing Face",
    description:"Awkwardness, nervousness, or embarrassment. Often used for uncomfortable situations."
},
{
    id:27,
    emoji:"🥳",
    name:"Partying Face",
    description:"Represents celebration, parties, birthdays, or joyous moments."
},
{
    id:28,
    emoji:"😵‍💫",
    name:"Face With Spiral Eyes",
    description:"Used for dizziness, confusion, overwhelm, or mental exhaustion."
},
{
    id:29,
    emoji:"🤤",
    name:"Drooling Face",
    description:"Used to express craving for food, attraction, or desire for something appealing."
},
{
    id:30,
    emoji:"😻",
    name:"Smiling Cat With Heart-Eyes",
    description:"Cute, affectionate, or loving feelings. Often used in playful or adorable contexts."
},
{
    id:31,
    emoji:"👻",
    name:"Ghost",
    description:"Represents fun, silliness, or Halloween. Also used jokingly to indicate 'ghosting' someone."
},
{
    id:32,
    emoji:"💀",
    name:"Skull",
    description:"Represents death, danger, or jokingly saying something is 'so funny I'm dead'."
},
{
    id:33,
    emoji:"🔥",
    name:"Fire",
    description:"Means something is awesome, attractive, cool, or trending. Also used to show intensity."
},
{
    id:34,
    emoji:"✨",
    name:"Sparkles",
    description:"Represents positivity, magic, glamour, new beginnings, or excitement."
},
{
    id:35,
    emoji:"🌈",
    name:"Rainbow",
    description:"Represents happiness, positivity, peace, and sometimes pride or hope."
},
{
    id:36,
    emoji:"⭐",
    name:"Star",
    description:"Used for excellence, appreciation, good luck, or something shining or special."
},
{
    id:37,
    emoji:"🌟",
    name:"Glowing Star",
    description:"Represents brilliance, success, or something special and outstanding."
},
{
    id:38,
    emoji:"💫",
    name:"Dizzy Symbol",
    description:"Represents dizziness, magic, sparkle, or whimsical motion."
},
{
    id:39,
    emoji:"🌙",
    name:"Crescent Moon",
    description:"Represents night, calmness, dreams, or a peaceful mood."
},
{
    id:40,
    emoji:"☀️",
    name:"Sun",
    description:"Symbolizes positivity, warmth, brightness, or a sunny day."
},
{
    id:41,
    emoji:"🌞",
    name:"Sun With Face",
    description:"Represents happiness, warmth, and a cheerful mood."
},
{
    id:42,
    emoji:"🌧️",
    name:"Cloud With Rain",
    description:"Represents sadness, gloomy mood, or rainy weather."
},
{
    id:43,
    emoji:"⛄",
    name:"Snowman",
    description:"Represents winter, cold weather, or playful holiday vibes."
},
{
    id:44,
    emoji:"❄️",
    name:"Snowflake",
    description:"Symbolizes winter, coldness, or something unique and delicate."
},
{
    id:45,
    emoji:"🌪️",
    name:"Tornado",
    description:"Represents chaos, overwhelm, or turbulent emotions."
},
{
    id:46,
    emoji:"🌊",
    name:"Water Wave",
    description:"Represents calmness, flow, ocean, or emotional waves."
},
{
    id:47,
    emoji:"🍎",
    name:"Red Apple",
    description:"Symbolizes health, knowledge, school, or temptation."
},
{
    id:48,
    emoji:"🍩",
    name:"Doughnut",
    description:"Represents cravings, sweetness, or a snack mood."
},
{
    id:49,
    emoji:"🍔",
    name:"Hamburger",
    description:"Represents hunger, fast food, or cravings."
},
{
    id:50,
    emoji:"🍕",
    name:"Pizza",
    description:"Represents delicious food, cravings, or a casual hangout."
},
{
    id:51,
    emoji:"🍟",
    name:"French Fries",
    description:"Represents snacks, fun outing, or cravings."
},
{
    id:52,
    emoji:"🍰",
    name:"Cake",
    description:"Used for birthdays, celebrations, or desserts."
},
{
    id:53,
    emoji:"🎂",
    name:"Birthday Cake",
    description:"Represents birthdays, celebrations, or special occasions."
},
{
    id:54,
    emoji:"🍫",
    name:"Chocolate Bar",
    description:"Represents cravings, sweetness, or treats."
},
{
    id:55,
    emoji:"🍉",
    name:"Watermelon",
    description:"Represents summer, freshness, fruit, or hydration."
},
{
    id:56,
    emoji:"🍓",
    name:"Strawberry",
    description:"Represents sweetness, freshness, or love."
},
{
    id:57,
    emoji:"🍒",
    name:"Cherries",
    description:"Represents cuteness, sweetness, or something enticing."
},
{
    id:58,
    emoji:"🍇",
    name:"Grapes",
    description:"Represents fruit, celebration, or richness."
},
{
    id:59,
    emoji:"🧁",
    name:"Cupcake",
    description:"Represents celebrations, sweetness, or cuteness."
},
{
    id:60,
    emoji:"🍿",
    name:"Popcorn",
    description:"Represents movies, entertainment, drama, or gossip."
},
{
    id:61,
    emoji:"🎉",
    name:"Party Popper",
    description:"Used for celebration, joy, success, and milestones."
},
{
    id:62,
    emoji:"🎊",
    name:"Confetti Ball",
    description:"Represents celebration, joy, or festive moments."
},
{
    id:63,
    emoji:"🎁",
    name:"Wrapped Gift",
    description:"Represents gifts, surprises, birthdays, or holidays."
},
{
    id:64,
    emoji:"🎈",
    name:"Balloon",
    description:"Represents celebration, fun, birthdays, and cheerful vibes."
},
{
    id:65,
    emoji:"🎃",
    name:"Jack-O'-Lantern",
    description:"Represents Halloween, spookiness, or fun horror themes."
},
{
    id:66,
    emoji:"🧸",
    name:"Teddy Bear",
    description:"Represents cuteness, comfort, childhood, or warmth."
},
{
    id:67,
    emoji:"🦋",
    name:"Butterfly",
    description:"Symbolizes transformation, beauty, freedom, or positivity."
},
{
    id:68,
    emoji:"🌹",
    name:"Rose",
    description:"Represents love, romance, beauty, or admiration."
},
{
    id:69,
    emoji:"🌻",
    name:"Sunflower",
    description:"Represents happiness, positivity, and warmth."
},
{
    id:70,
    emoji:"🌺",
    name:"Hibiscus",
    description:"Represents beauty, femininity, or tropical vibes."
},
{
    id:71,
    emoji:"🌼",
    name:"Blossom",
    description:"Represents spring, nature, peace, or growth."
},
{
    id:72,
    emoji:"🌵",
    name:"Cactus",
    description:"Represents deserts, resilience, or tough situations."
},
{
    id:73,
    emoji:"🌴",
    name:"Palm Tree",
    description:"Represents vacation, tropical places, or relaxation."
},
{
    id:74,
    emoji:"🐶",
    name:"Dog Face",
    description:"Represents pets, loyalty, cuteness, or friendliness."
},
{
    id:75,
    emoji:"🐱",
    name:"Cat Face",
    description:"Represents cuteness, independence, or playful mood."
},
{
    id:76,
    emoji:"🐻",
    name:"Bear Face",
    description:"Represents strength, cuteness, or warmth."
},
{
    id:77,
    emoji:"🐼",
    name:"Panda Face",
    description:"Represents cuteness, peace, or softness."
},
{
    id:78,
    emoji:"🐯",
    name:"Tiger Face",
    description:"Represents strength, confidence, bravery, or fierceness."
},
{
    id:79,
    emoji:"🐰",
    name:"Rabbit Face",
    description:"Represents cuteness, innocence, or fast movement."
},
{
    id:80,
    emoji:"🐸",
    name:"Frog Face",
    description:"Represents nature, silliness, or funny expressions."
},
{
    id:81,
    emoji:"🐢",
    name:"Turtle",
    description:"Represents patience, calmness, or slow pace."
},
{
    id:82,
    emoji:"🦁",
    name:"Lion",
    description:"Represents bravery, strength, pride, or leadership."
},
{
    id:83,
    emoji:"🦄",
    name:"Unicorn",
    description:"Represents magic, fantasy, uniqueness, or positivity."
},
{
    id:84,
    emoji:"🐝",
    name:"Bee",
    description:"Represents hard work, nature, cuteness, or busyness."
},
{
    id:85,
    emoji:"🦊",
    name:"Fox Face",
    description:"Represents cleverness, playfulness, or charm."
},
{
    id:86,
    emoji:"🐍",
    name:"Snake",
    description:"Represents danger, betrayal, transformation, or cleverness."
},
{
    id:87,
    emoji:"🦜",
    name:"Parrot",
    description:"Represents talkativeness, colorfulness, or tropical vibes."
},
{
    id:88,
    emoji:"🕊️",
    name:"Dove",
    description:"Represents peace, purity, hope, or spirituality."
},
{
    id:89,
    emoji:"🦆",
    name:"Duck",
    description:"Represents silliness, calmness, or nature."
},
{
    id:90,
    emoji:"🐦",
    name:"Bird",
    description:"Represents freedom, simplicity, or messages."
},
{
    id:91,
    emoji:"🐠",
    name:"Tropical Fish",
    description:"Represents the ocean, calmness, or beauty underwater."
},
{
    id:92,
    emoji:"🐬",
    name:"Dolphin",
    description:"Represents intelligence, joy, friendliness, or the sea."
},
{
    id:93,
    emoji:"🐳",
    name:"Spouting Whale",
    description:"Represents ocean fun, large emotions, or excitement."
},
{
    id:94,
    emoji:"🦀",
    name:"Crab",
    description:"Represents the beach, zodiac sign Cancer, or stubbornness."
},
{
    id:95,
    emoji:"✨",
    name:"Sparkles",
    description:"Represents magic, shine, positivity, or excitement."
},
{
    id:96,
    emoji:"⚡",
    name:"High Voltage",
    description:"Represents energy, shock, excitement, or speed."
},
{
    id:97,
    emoji:"💡",
    name:"Light Bulb",
    description:"Represents ideas, creativity, innovation, or realization."
},
{
    id:98,
    emoji:"🔔",
    name:"Bell",
    description:"Represents notifications, alerts, reminders, or attention."
},
{
    id:99,
    emoji:"❤️",
    name:"Red Heart",
    description:"Represents love, affection, or deep emotional connection."
},
{
    id:100,
    emoji:"🧠",
    name:"Brain",
    description:"Represents intelligence, thinking, mental focus, or creativity."
}

]

export default emojis;
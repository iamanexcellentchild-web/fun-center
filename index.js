async function getJoke(){
try{
    const response= await fetch("https://api.api-ninjas.com/v1/jokes", {
        headers:{
            "X-Api-Key": "2ViHf44dZGOHb5y3cajpJAfAHrLFk19yZZYNrMHW"

        }
    });
    if(!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data= await response.json();
    document.getElementById("joked").textContent=data[0].joke;

}
catch(error){
    console.error("Error fetching joke");
    document.getElementById("joked").textContent="Failed  to load";    

}
}
getJoke();
document.getElementById("joke-button").addEventListener("click", getJoke);

function getScience(){
   const facts=[
    "A day on Venus is longer than its year — it takes 243 Earth days to rotate once, but only 225 to orbit the Sun.",
    "Octopuses have three hearts and blue blood.",
    "Honey never spoils — archaeologists have found 3,000-year-old honey in Egyptian tombs that's still edible.",
    "The human body contains about 37 trillion cells.",
    "Bananas are naturally slightly radioactive due to their potassium content.",
    "A bolt of lightning is roughly five times hotter than the surface of the Sun.",
    "Neutron stars are so dense that a teaspoon of their material would weigh about a billion tons.",
    "There are more possible iterations of a game of chess than atoms in the observable universe.",
    "Sharks existed before trees — sharks are about 400 million years old, trees about 350 million.",
    "Water can boil and freeze at the same time — it's called the triple point.",
    "Your stomach gets an entirely new lining every 3-5 days to avoid digesting itself.",
    "Some metals, like gallium, can melt in your hand due to their low melting point.",
    "The Eiffel Tower grows about 15 cm taller in summer due to thermal expansion of the iron.",
    "A single strand of spider silk is stronger than a strand of steel of the same thickness.",
    "There's a planet made largely of diamond, known as 55 Cancri e.",
    "The Great Wall of China is not actually visible from space with the naked eye.",
    "Humans share about 60% of their DNA with bananas.",
    "Hot water can freeze faster than cold water under certain conditions — this is called the Mpemba effect.",
    "The average cloud weighs around 500,000 kilograms.",
    "Jupiter's Great Red Spot is a storm that has been raging for at least 350 years.",
    "Some turtles can breathe through their butts, a process called cloacal respiration.",
    "There are more trees on Earth (about 3 trillion) than stars in the Milky Way.",
    "Wombat poop is cube-shaped, which helps it stay in place and mark territory.",
    "A group of flamingos is called a 'flamboyance.'",
    "The Antarctic ice sheet holds about 60% of the world's fresh water.",
    "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.",
    "Tardigrades (water bears) can survive in the vacuum of outer space.",
    "The Moon is slowly drifting away from Earth at about 3.8 cm per year.",
    "DNA in a single human cell, if uncoiled, would stretch about 2 meters long.",
    "A cloud of alcohol big enough to make 400 trillion trillion pints of beer was discovered in space near the center of the Milky Way."
 
   ];
   const randomIndex=Math.floor(Math.random()* facts.length);
   
   document.getElementById("scienced").textContent= facts[randomIndex];

}
document.getElementById("science-button").addEventListener("click", getScience);

function getQuotes(){
   const quotes=[
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  { text: "Do not go where the path may lead, go instead where there is no path and leave a trail.", author: "Ralph Waldo Emerson" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { text: "Not everything that is faced can be changed, but nothing can be changed until it is faced.", author: "James Baldwin" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "The mind is everything. What you think you become.", author: "Buddha" },
  { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle" },
  { text: "An unexamined life is not worth living.", author: "Socrates" },
  { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates" },
  { text: "Injustice anywhere is a threat to justice everywhere.", author: "Martin Luther King Jr." },
  { text: "Darkness cannot drive out darkness; only light can do that.", author: "Martin Luther King Jr." },
  { text: "I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin.", author: "Martin Luther King Jr." },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "First they ignore you, then they laugh at you, then they fight you, then you win.", author: "Mahatma Gandhi" },
  { text: "The weak can never forgive. Forgiveness is the attribute of the strong.", author: "Mahatma Gandhi" },
  { text: "That's one small step for man, one giant leap for mankind.", author: "Neil Armstrong" },
  { text: "I think, therefore I am.", author: "René Descartes" },
  { text: "Give me liberty, or give me death!", author: "Patrick Henry" },
  { text: "Ask not what your country can do for you, ask what you can do for your country.", author: "John F. Kennedy" },
  { text: "The only thing we have to fear is fear itself.", author: "Franklin D. Roosevelt" },
  { text: "Float like a butterfly, sting like a bee.", author: "Muhammad Ali" },
  { text: "I am the greatest, I said that even before I knew I was.", author: "Muhammad Ali" },
  { text: "Genius is one percent inspiration and ninety-nine percent perspiration.", author: "Thomas Edison" },
  { text: "If I have seen further, it is by standing on the shoulders of giants.", author: "Isaac Newton" },
  { text: "Imagination is more important than knowledge.", author: "Albert Einstein" },
  { text: "Logic will get you from A to B. Imagination will take you everywhere.", author: "Albert Einstein" },
  { text: "It is our choices that show what we truly are, far more than our abilities.", author: "J.K. Rowling" },
  { text: "All we have to decide is what to do with the time that is given us.", author: "J.R.R. Tolkien" },
  { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
  { text: "May the Force be with you.", author: "George Lucas (Star Wars)" },
  { text: "To be, or not to be, that is the question.", author: "William Shakespeare" },
  { text: "All the world's a stage, and all the men and women merely players.", author: "William Shakespeare" },
  { text: "Fortune favors the bold.", author: "Virgil" },
  { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" }
   ];
   const randomIndex=Math.floor(Math.random()* quotes.length);
   
   document.getElementById("quoted").textContent= quotes[randomIndex].text;
   document.getElementById("author").textContent+=quotes[randomIndex].author;

}

document.getElementById("quotes-button").addEventListener("click", getQuotes);



const express = require('express');

const app = express();

app.get('/', (req,res) => {
    console.log("get route");
    res.send("Hey, welcome to the server");
})

app.post('/result', (req,res) => {
    //const sentence = "I love working with Javascript and Node.js";
    const sentence = req.body.Sentence;

    const words = sentence.split(" ");
    const wordCount = words.length;

    const uniqueWordsSet = new Set(words.map(word => word.toLowerCase()));
    const uniqueWords = Array.from(uniqueWordsSet);

    const reversedWords = words.slice().reverse();
    const reversedSentence = reversedWords.join(" ");

    const output = {
        word_count : wordCount,
        unique_words: uniqueWords,
        reversed_sentence: reversedSentence 
    };
    console.log("post route");
    res.send("post request received" + JSON.stringify(output));
})

//app.use(express.json());

app.listen(3000, () => {
    console.log("Your server is running.");
});
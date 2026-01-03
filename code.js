let readLineSync=require('readline-sync');

// let userName=
let score=0;
const database={
  data:[
    {
      question:"array index starts from",
      
      options:{
        a:0,
        b:1,
        c:2,
        d:3
      },
      
      correctAnswer:'a'
    },
    {
    question:"How to find Array Last Index in Js",
      options:{
        a:'arr.length-1',
        b:'arr.length',
        c:'arr.size-1',
        d:'arr.size'
      },
      correctAnswer:'a'
    },
    {
      question:'Stack follows which principal',
      options:{
        a:'FIFO',
        b:'LIFO',
        c:'FILO',
        d:'None'
      },
      correctAnswer:'b'
    }
  ]
}


function showQuestion(){
  for(let i=0;i<database.data.length;i++){
    console.log(`\n${i+1}.`+database.data[i].question+'\n');
    for(let option in database.data[i].options){
      console.log(`${option} - ${database.data[i].options[option]}\n`);
    }
    let answer=readLineSync.question('Select the correct option: ');
    if(answer==database.data[i].correctAnswer){
      score++;
      console.log(`Congrats your anser is correct`);
    }
    else{
      console.log('OOPS your Entered a wrong Answer Try Again');
    }
  }
}
console.log("You Scored Marks in this Quiz is "+ score)
showQuestion();
console.log("You Scored Marks in this Quiz is "+ score)
// console.log(database.data[1].options)
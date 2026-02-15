// counting word in sentance
// I studied JavaScript but JavaScript studied me
// Code runs perfectly only when the interviewer leaves

//first method
function sentance(example) {
  let word = example.split(" ");
  let space = word.filter((element) => element != "");
  return space.length;
}

// second method
// function sentance(example) {
//   return example.trim().split(/\s+/).length;
// }

console.log(
  "our words in first sentance is",
  sentance("I studied JavaScript but JavaScript studied me")
);

console.log(
  "our words in first sentance is",
  sentance("Code runs perfectly only when the interviewer leaves")
);

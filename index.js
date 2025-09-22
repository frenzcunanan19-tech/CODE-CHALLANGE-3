


 
function avg(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function announceWinner(dolphins, koalas, minScore = 0) {
  const avgD = avg(dolphins);
  const avgK = avg(koalas);

  
  console.log(`Dolphins avg: ${avgD.toFixed(2)}, Koalas avg: ${avgK.toFixed(2)}`);

  if (avgD > avgK && avgD >= minScore) {
    console.log("Dolphins win the trophy 🏆");
  } else if (avgK > avgD && avgK >= minScore) {
    console.log("Koalas win the trophy 🏆");
  } else if (avgD === avgK && avgD >= minScore && avgK >= minScore) {
    console.log("Both teams win the trophy 🏆");
  } else {
    console.log("No team wins the trophy 😢");
  }
}

// Part 1 
console.log("P1");
announceWinner([96, 108, 89], [88, 91, 110]);

// Part 2
console.log("P2");
announceWinner([97, 112, 101], [109, 95, 123], 100);

// Part 3 
console.log("P3");
announceWinner([97, 112, 101], [109, 95, 106], 100);
function createGreetingCounter() {
  let greetingCount = 0;
  return function(callback) {
    greetingCount++;
    callback(greetingCount);
  };
}

function displayGreeting(count) {
  console.log(`Hello! You've been greeted ${count} times.`);
}

const greetUser = createGreetingCounter();

greetUser(displayGreeting);
greetUser(displayGreeting);
greetUser(displayGreeting);
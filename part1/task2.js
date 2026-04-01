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

function fetchUserData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ name: "Sailesh", age: 21 });
    }, 2000);
  });
}

async function greetAndFetchData() {
  const greetUser = createGreetingCounter();
  greetUser(displayGreeting);
  const userData = await fetchUserData();
  console.log(`User Data: Name - ${userData.name}, Age - ${userData.age}`);
}

greetAndFetchData();
  function saveData() {
            // Read input values
            const name = document.getElementById("name").value;
            const age = document.getElementById("age").value;

            // Create a JavaScript object
            const person = {
                name: name,
                age: age
            };

            // Convert object to JSON string
            const jsonString = JSON.stringify(person);

            // Display JSON string
            document.getElementById("jsonOutput").textContent = jsonString;

            // Convert JSON string back to object
            const parsedObject = JSON.parse(jsonString);

            // Display sentence using parsed object
            document.getElementById("result").textContent =
                `${parsedObject.name} is ${parsedObject.age} years old.`;
        }





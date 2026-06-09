
        // Get elements
        const generateButton = document.getElementById("generateButton");
        const resetButton = document.getElementById("resetButton");
        const spellArea = document.getElementById("spellArea");
        const ingredients = document.querySelectorAll("#ingredientsList li");

        // Function to generate a random color
        function getRandomColor() {
            const letters = "0123456789ABCDEF";
            let color = "#";

            for (let i = 0; i < 6; i++) {
                color += letters[Math.floor(Math.random() * 16)];
            }

            return color;
        }

        // Generate Spell Button
        generateButton.addEventListener("click", function () {

            let countdown = 3;
            spellArea.textContent = countdown;

            const timer = setInterval(() => {
                countdown--;

                if (countdown > 0) {
                    spellArea.textContent = countdown;
                } else {
                    clearInterval(timer);

                    // Select random ingredient
                    const randomIndex = Math.floor(Math.random() * ingredients.length);
                    const spell = ingredients[randomIndex].textContent;

                    // Display spell
                    spellArea.textContent = "✨ " + spell + " ✨";

                    // Change background color
                    spellArea.style.backgroundColor = getRandomColor();
                }
            }, 1000);
        });

        // Reset Button
        resetButton.addEventListener("click", function () {
            spellArea.textContent = "Ready for magic...";
            spellArea.style.backgroundColor = "white";
        });
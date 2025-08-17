 const noBtn = document.getElementById('noBtn');
        const yesBtn = document.getElementById('yesBtn');
        const container = document.querySelector('.container');   
        // Move No button on hover/mousedown
        noBtn.addEventListener('mouseover', moveNoButton);
        noBtn.addEventListener('mousedown', moveNoButton);
        
        function moveNoButton() {
            const containerRect = container.getBoundingClientRect();
            const containerWidth = containerRect.width;
            const containerHeight = containerRect.height;
            
            const btnWidth = noBtn.offsetWidth;
            const btnHeight = noBtn.offsetHeight;
            
            // Calculate available space (keeping button fully visible)
            const maxX = containerWidth - btnWidth - 50;
            const maxY = containerHeight - btnHeight - 50;
            
            // Generate random position
            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;
            
            // Apply new position
            noBtn.style.left = `${randomX}px`;
            noBtn.style.top = `${randomY}px`;
        }
        
        // Yes button action
        yesBtn.addEventListener('click', function() {
            document.body.innerHTML =`
           <div class="container  d-flex flex-column justify-content-center align-items-center" style="background-color: rgba(251, 0, 130, 0.604);">
                <img style="width: 40%; " src="https://i.pinimg.com/originals/cc/2e/4f/cc2e4f54a11352ff0fc1b9ebf1a323c7.gif" alt="">
                <h1>YYAAAYYYAAYYAAYY!!!!!</h1>
                 <span class="fs-6 text-white">I love you more than the universe❤️</span>

             </div>
            `
        });
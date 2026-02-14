noBtn.addEventListener("mouseover" , () => {
    const newX = Math.random() * window.innerWidth;
    const newY = Math.random() * window.innerHeight;

    noBtn.style.position = "absolute"
    notBtn.style.left = newX + "px";
    notBtn.style.top = newY + "px";
    
});

yesBtn.addEventListener("click", () => {
    const timeoutId = setTimeout(() => {
        heartloader.style.display= "none";
        resultContainer.style.display = "inherit";
        gifResult.play();
    }, 3000);
});

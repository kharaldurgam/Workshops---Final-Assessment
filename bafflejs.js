    // Lista viesteistä
    const viestit = [
        "Secret code cracked: operation is starting.",
        "Alert: unknown signal detected from deep space.",
        "System overheating – cooling sequence initiated.",
        "Mission accomplished. Returning to base."
      ];
  
      // Luodaan Baffle-animaatio ja määritetään käytettävät sekoitusmerkit
      const anim = baffle("#msg", {
        characters: "░▒▓█<>/\\*#"
      });
  
      let i = 0;
  
      // Kuunnellaan napin painallusta
      document.getElementById("btn").addEventListener("click", () => {
        const teksti = viestit[i];
        i = (i + 1) % viestit.length;
  
        // Sekoitetaan merkeillä ja paljastetaan teksti 8000 ms aikana
        anim.text(() => teksti).start().reveal(8000);
      });

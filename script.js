function generate() {
  let ram = document.getElementById("ram").value;

  let sensitivity;

  if (ram <= 4) {
    sensitivity = {
      general: 90,
      redDot: 80,
      scope: 70,
      awm: 50
    };
  } else if (ram <= 6) {
    sensitivity = {
      general: 100,
      redDot: 90,
      scope: 80,
      awm: 60
    };
  } else {
    sensitivity = {
      general: 110,
      redDot: 100,
      scope: 90,
      awm: 70
    };
  }

  document.getElementById("result").innerHTML =
    `🔥 RESULT <br>
     General: ${sensitivity.general} <br>
     Red Dot: ${sensitivity.redDot} <br>
     Scope: ${sensitivity.scope} <br>
     AWM: ${sensitivity.awm}`;
}

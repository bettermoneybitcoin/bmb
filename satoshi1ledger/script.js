let cheated = false;

function send(){
  const f = document.getElementById("from").value;
  const t = document.getElementById("to").value;
  const amt = Number(document.getElementById("amt").value);

  if(f===t) return;

  const fb = document.getElementById(f);
  const tb = document.getElementById(t);

  if(Number(fb.innerText) < amt){
    msg("❌ Not enough balance.");
    return;
  }

  fb.innerText = Number(fb.innerText) - amt;
  tb.innerText = Number(tb.innerText) + amt;

  msg("Transaction processed.");
}

function cheat(){
  document.getElementById("a").innerText = 999;
  document.getElementById("b").innerText = 999;
  cheated = true;
  msg("⚠ Central server changed balances!");
  document.getElementById("next").style.display = "block";
}

function msg(t){
  document.getElementById("msg").innerText = t;
}

function unlock(){
  alert(
`Lesson unlocked:

Anyone who controls the ledger
can create money or steal it.

You must remove central control.`
  );

  // later: notify WordPress that chapter completed
  // window.parent.postMessage("chapter1-complete","*");
}

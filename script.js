let total = 0;
let atiku = 0;
let tinubu = 0;
let obi = 0;

function vote(){
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let candidate = document.getElementById("candidate").value;
    let error = document.getElementById("error");
    error.innerHTML = "";

    if (name === ""  || age === "" || candidate === ""){
        error.innerHTML = "please fill all fields!";
    }
    else if (age < 18){
        error.innerHTML = "You must be 18 or older to vote"
    }
    else {
        total++;

        if ( candidate  === "atiku"){
            atiku++;
        }
        else if (candidate === "tinubu"){
            tinubu++;
        }
        else if (candidate === "obi"){
            obi++
        }

        document.getElementById("totalVotes").innerHTML = total;
        document.getElementById("atikuVotes").innerHTML = atiku;
        document.getElementById("tinubuVotes").innerHTML = tinubu;
        document.getElementById("obiVotes").innerHTML = obi;
         alert("Vote submitted successfully!");
          // Clear inputs
            document.getElementById("name").value = "";
            document.getElementById("age").value = "";
            document.getElementById("candidate").value = "";
    }
}

function login(redirectPage) {
    const username =document.getElementById("username").value;
    const passwoord = document.getElementById("password").value;
    const errorDiv = document.getElementById("error");

    // Example validation

    if (username === "Emmanuel Ewa" && passwoord === "201314"){
        // Login success  → redirect
        window.location.href = redirectPage;
    } else {
        errorDiv.innerText = "Invalid username or password"
    }
}

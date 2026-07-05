const title = document.getElementById("title");
const message = document.getElementById("message");
const buttons = document.getElementById("buttons");

const birthdayText = "Happy Birthday, Haifa ❤️";

const msg =
"Some gifts are bought.\n\nThis one was built from memories.\n\nReady to begin?";

let i = 0;

function typeTitle() {

    if(i < birthdayText.length){

        title.innerHTML += birthdayText.charAt(i);

        i++;

        setTimeout(typeTitle,90);

    }

    else{

        setTimeout(typeMessage,700);

    }

}

let j = 0;

function typeMessage(){

    if(j < msg.length){

        if(msg.charAt(j)=="\n"){

            message.innerHTML += "<br>";

        }

        else{

            message.innerHTML += msg.charAt(j);

        }

        j++;

        setTimeout(typeMessage,40);

    }

    else{

        setTimeout(()=>{

            buttons.style.display="block";

        },800);

    }

}

window.onload = function(){

    typeTitle();

}
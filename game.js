

var gamePattern = [];

var userClickedPattern = [];

var level = 0;

var buttonColors = ["red", "blue", "green", "yellow"];

function playSound(name){

    var audio = new Audio("./sounds/" + name + ".mp3");
    audio.play();

}

$(".btn").click(function () {
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    //console.log(userClickedPattern);
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length);
  });

  function animatePress(currentColour){
    $("#"+currentColour).addClass("pressed");
    setTimeout(function(){
        $("#"+currentColour).removeClass("pressed");
    }, 100);
  }

function checkAnswer(currentLevel){

    var size = currentLevel;

    if(gamePattern.length != 0 && userClickedPattern[size-1] === gamePattern[size-1]){
        
        if(size === gamePattern.length){
            userClickedPattern = [];
            setTimeout(function(){
                nextSequence();
            }, 1000);
        }

    }else{

        var audio = new Audio("./sounds/wrong.mp3");
        audio.play();

        $("body").addClass("game-over");

        setTimeout(function(){
            $("body").removeClass("game-over");
        }, 200);

        $("h1").text("Game Over, Press Any Key to Restart");

        gamePattern = [];
        userClickedPattern = [];
        level = 0;
        
    }

}




function nextSequence() {
  var randomNumber = Math.floor(Math.random() * 4);

  var randomChosenColour = buttonColors[randomNumber];

  gamePattern.push(randomChosenColour);

  $("#" + randomChosenColour)
    .fadeOut(100)
    .fadeIn(100);

    playSound(randomChosenColour);
    level++;

    
    $("h1").text("Level " + level);
    
  
}

$(document).keypress(function(){

    if(gamePattern.length === 0){

        $("h1").text("Level 0");
        nextSequence();
    }
})


var buttonColors =["red" , "blue" , "yellow" , "green"];
var gamePattern = [];
var userClickedPattern =[];
var started = false;
var level=0;

$(".btn").click(function()
   {userClickedButton(this.id);})

$(document).keydown(function () {
  if (!started) {
    $("h1").text("Level " + level);
    nextSequence();
    started = true;
  }
});

function startOver()
{
    level=0;
    started= false;
    gamePattern=[];
}

function checkAnswer(currentLevel)
{
    if(gamePattern[currentLevel]===userClickedPattern[currentLevel])
    {
        console.log("success");

        if(gamePattern.length===userClickedPattern.length)

        {
            userClickedPattern=[];
            setTimeout(function()
        { nextSequence();},1000);
          
        }
    }
    else
        {
            console.log("Wrong");
            var ad1= new Audio('./sounds/wrong.mp3');
            ad1.play();
            
            $("body").addClass("game-over");
            setTimeout(function () {
            $("body").removeClass("game-over");
            }, 200);

            $("h1").text("Game Over, Press Any Key to Restart");

            startOver();
            
        }   
}


function playSound (Color)
{
    switch (Color) {
  case "red":
    var audio = new Audio('./sounds/red.mp3');
    audio.play();
    break;
  case "blue":
    var audio = new Audio('./sounds/blue.mp3');
    audio.play();
    break;
  case "green":
    var audio = new Audio('./sounds/green.mp3');
    audio.play();
    break;
  case "yellow":
    var audio = new Audio('./sounds/yellow.mp3');
    audio.play();
    break;

  default:
    var audio = new Audio('./sounds/wrong.mp3');
    audio.play();
}

}
function userClickedButton(color)
{
    userChosenColor = color;
    userClickedPattern.push(userChosenColor);

    $("#" + userChosenColor).addClass("pressed");
    setTimeout(function () {
    $("#" + userChosenColor).removeClass("pressed");
    }, 100);
    
     playSound(userChosenColor);

     
     checkAnswer(userClickedPattern.length-1);

}
function nextSequence()
{
    level++;
    $("h1").text("Level " + level);

    var randomNumber=  Math.floor(Math.random()*4);
    randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);
    console.log(randomChosenColor);

    $("#" + randomChosenColor)
    .fadeOut(100)
    .fadeIn(100);
    
    playSound(randomChosenColor);
    
}







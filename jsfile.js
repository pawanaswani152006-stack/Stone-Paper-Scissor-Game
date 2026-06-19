document.querySelectorAll(".selectionRed").forEach((btnRed)=>{
    btnRed.disabled=true;
})
document.querySelectorAll(".selectionBlue").forEach((btnBlue)=>{
    btnBlue.disabled=true;
})
document.querySelector("#play").onclick=()=>{
    document.querySelector("#page1").style.animation="flip 0.2s linear 0s 1 forwards"
    setTimeout(()=>{
        document.querySelector("#page1").style.display="none";
        document.querySelector("#page2").style.display="flex";
        document.querySelector("#page2").style.animation="flip2 0.2s linear 0s 1 forwards";
    },200);
    setTimeout(()=>{
        document.querySelector("#comments").style.display="flex";
        document.querySelector("#commentPara").innerText="Now select your gesture...";
    },500);
    document.querySelector("#select1").onclick=()=>{
        document.querySelector("#battleField").style.backgroundImage="url('battleField.jpg')";
        document.querySelectorAll(".selectionBlue").forEach((btn)=>{
            btn.style.display="inline-block";
        })
        document.querySelectorAll(".selectionRed").forEach((btn)=>{
            btn.style.display="inline-block";
        })
        document.querySelector("#forBlue").style.removeProperty("animation","blueWin 0.2s linear 0s infinite alternate");
        document.querySelector("#forRed").style.removeProperty("animation","redWin 0.2s linear 0s infinite alternate");
        document.querySelector("#comments").style.display="none";
        document.querySelector("#battleField").style.display="flex";
        document.querySelector("#battleField").style.justifyContent="center";
        document.querySelector("#battleField").style.alignItems="center";
        document.querySelector("#count").style.display="flex";
        document.querySelector("#count").innerText="3";
        document.querySelector("#count").style.animation="countAnimation 0.5s linear 0s 8 alternate";
        setTimeout(()=>{
            document.querySelector("#count").innerText="2";
        },1000);
        setTimeout(()=>{
            document.querySelector("#count").innerText="1";
        },2000);
        setTimeout(()=>{
            document.querySelector("#count").innerText="Go";
        },3000);
        setTimeout(()=>{
            document.querySelector("#count").style.display="none";
            document.querySelectorAll(".selectionRed").forEach((btn)=>{
                    btn.disabled=false;
            })
            document.querySelectorAll(".selectionBlue").forEach((btn)=>{
                    btn.disabled=false;
            })
        },4000);
        let red=document.querySelectorAll(".selectionRed");
        let blue=document.querySelectorAll(".selectionBlue");
        let redChoice="none";
        let blueChoice="none";
        red.forEach((redButton)=>{
            redButton.addEventListener("click",(e)=>{
                redChoice=e.currentTarget.value;
            })
        })
        blue.forEach((blueButton)=>{
            blueButton.addEventListener("click",(e)=>{
                blueChoice=e.currentTarget.value;
            })
        })
        setTimeout(()=>{
            document.querySelector("#comments").style.display="flex";
            document.querySelector("#select1").innerText="Select Again";
            document.querySelector("#select2").style.display="inline-block";
            document.querySelector("#select1").style.width="50vw";
            document.querySelector("#selectButton").style.justifyContent="space-evenly";
            if(redChoice===blueChoice){
                document.querySelector("#commentPara").innerText="Draw";
            }else if(redChoice==="redStone"){
                if(blueChoice==="bluePaper"){
                    document.querySelector("#commentPara").innerText="Blue Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('paperWin.avif')";
                    document.querySelector("#forBlue").style.animation="blueWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#stone2").style.display="none";
                    document.querySelector("#scissor2").style.display="none";
                    document.querySelector("#commentPara").style.color="blue";
                }else if(blueChoice==="blueScissor"){
                    document.querySelector("#commentPara").innerText="Red Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('stoneWin.jpg')";
                    document.querySelector("#forRed").style.animation="redWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper1").style.display="none";
                    document.querySelector("#scissor1").style.display="none";
                    document.querySelector("#commentPara").style.color="red";
                }else if(blueChoice==="blueStone"){
                    document.querySelector("#commentPara").innerText="Draw";
                }else{
                    document.querySelector("#commentPara").innerText="Red Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('stoneWin.jpg')";
                    document.querySelector("#forRed").style.animation="redWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper1").style.display="none";
                    document.querySelector("#scissor1").style.display="none";
                    document.querySelector("#commentPara").style.color="red";
                }
            }else if(redChoice==="redPaper"){
                if(blueChoice==="blueStone"){
                    document.querySelector("#commentPara").innerText="Red Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('paperWin.avif')";
                    document.querySelector("#forRed").style.animation="redWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#stone1").style.display="none";
                    document.querySelector("#scissor1").style.display="none";
                    document.querySelector("#commentPara").style.color="red";
                }else if(blueChoice==="blueScissor"){
                    document.querySelector("#commentPara").innerText="Blue Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('scissorWin.webp')";
                    document.querySelector("#forBlue").style.animation="blueWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper2").style.display="none";
                    document.querySelector("#stone2").style.display="none";
                    document.querySelector("#commentPara").style.color="blue";
                }else if(blueChoice==="bluePaper"){
                    document.querySelector("#commentPara").innerText="Draw";
                }else{
                    document.querySelector("#commentPara").innerText="Red Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('paperWin.avif')";
                    document.querySelector("#forRed").style.animation="redWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#stone1").style.display="none";
                    document.querySelector("#scissor1").style.display="none";
                    document.querySelector("#commentPara").style.color="red";
                }
            }else if(redChoice==="redScissor"){
                if(blueChoice==="blueStone"){
                    document.querySelector("#commentPara").innerText="Blue Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('stoneWin.jpg')";
                    document.querySelector("#forBlue").style.animation="blueWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper2").style.display="none";
                    document.querySelector("#scissor2").style.display="none";
                    document.querySelector("#commentPara").style.color="blue";
                }else if(blueChoice==="bluePaper"){
                    document.querySelector("#commentPara").innerText="Red Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('scissorWin.webp')";
                    document.querySelector("#forRed").style.animation="redWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper1").style.display="none";
                    document.querySelector("#stone1").style.display="none";
                    document.querySelector("#commentPara").style.color="red";
                }else if(blueChoice==="blueScissor"){
                    document.querySelector("#commentPara").innerText="Draw";
                }else{
                    document.querySelector("#commentPara").innerText="Red Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('scissorWin.webp')";
                    document.querySelector("#forRed").style.animation="redWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper1").style.display="none";
                    document.querySelector("#stone1").style.display="none";
                    document.querySelector("#commentPara").style.color="red";
                }
            }else if(blueChoice!=="none" && redChoice==="none"){
                if(blueChoice==="blueStone"){
                    document.querySelector("#battleField").style.backgroundImage="url('stoneWin.jpg')";
                    document.querySelector("#commentPara").innerText="Blue Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('stoneWin.jpg')";
                    document.querySelector("#forBlue").style.animation="blueWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper2").style.display="none";
                    document.querySelector("#scissor2").style.display="none";
                    document.querySelector("#commentPara").style.color="blue";
                }else if(blueChoice==="bluePaper"){
                    document.querySelector("#battleField").style.backgroundImage="url('paperWin.avif')";
                    document.querySelector("#commentPara").innerText="Blue Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('stoneWin.jpg')";
                    document.querySelector("#forBlue").style.animation="blueWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#stone2").style.display="none";
                    document.querySelector("#scissor2").style.display="none";
                    document.querySelector("#commentPara").style.color="blue";
                }else{
                    document.querySelector("#battleField").style.backgroundImage="url('scissorWin.webp')";
                    document.querySelector("#commentPara").innerText="Blue Wins";
                    document.querySelector("#battleField").style.backgroundImage="url('stoneWin.jpg')";
                    document.querySelector("#forBlue").style.animation="blueWin 0.2s linear 0s infinite alternate";
                    document.querySelector("#paper2").style.display="none";
                    document.querySelector("#stone2").style.display="none";
                    document.querySelector("#commentPara").style.color="blue";
                }
            }
            document.querySelectorAll(".selectionRed").forEach((btnRed)=>{
                btnRed.disabled=true;
            })
            document.querySelectorAll(".selectionBlue").forEach((btnBlue)=>{
                btnBlue.disabled=true;
            })
        },7000);

    }
    document.querySelector("#select2").onclick=()=>{
        location.href="https://www.google.com/";
    }
}
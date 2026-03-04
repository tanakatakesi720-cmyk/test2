let currentLang="jp";

const text={
 jp:{ title:"テトリス", gameover:"ゲームオーバー" },
 en:{ title:"TETRIS", gameover:"GAME OVER" }
};

function setLang(lang){
 currentLang=lang;
 document.getElementById("title").innerText=text[lang].title;
}

const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");

const COLS=10;
const ROWS=20;
const SIZE=30;

canvas.width=COLS*SIZE;
canvas.height=ROWS*SIZE;

const SHAPES=[
 [[1,1,1,1]],
 [[1,1],[1,1]],
 [[0,1,0],[1,1,1]],
 [[0,1,1],[1,1,0]],
 [[1,1,0],[0,1,1]],
 [[1,0,0],[1,1,1]],
 [[0,0,1],[1,1,1]]
];

let board=[];
let piece;
let x;
let y;

function init(){
 board=[];
 for(let r=0;r<ROWS;r++){
  board[r]=new Array(COLS).fill(0);
 }
}

function newPiece(){
 piece=JSON.parse(JSON.stringify(
  SHAPES[Math.floor(Math.random()*SHAPES.length)]
 ));
 x=3;
 y=0;
 if(collide(0,0)){
  alert(text[currentLang].gameover);
  init();
 }
}

function drawBlock(px,py,color){
 ctx.fillStyle=color;
 ctx.fillRect(px*SIZE,py*SIZE,SIZE,SIZE);
 ctx.strokeRect(px*SIZE,py*SIZE,SIZE,SIZE);
}

function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);

 for(let r=0;r<ROWS;r++){
  for(let c=0;c<COLS;c++){
   if(board[r][c]) drawBlock(c,r,"cyan");
  }
 }

 for(let r=0;r<piece.length;r++){
  for(let c=0;c<piece[r].length;c++){
   if(piece[r][c]) drawBlock(x+c,y+r,"yellow");
  }
 }
}

function collide(dx,dy,test=piece){
 for(let r=0;r<test.length;r++){
  for(let c=0;c<test[r].length;c++){
   if(test[r][c]){
    let nx=x+c+dx;
    let ny=y+r+dy;
    if(nx<0||nx>=COLS||ny>=ROWS) return true;
    if(ny>=0&&board[ny][nx]) return true;
   }
  }
 }
 return false;
}

function merge(){
 for(let r=0;r<piece.length;r++){
  for(let c=0;c<piece[r].length;c++){
   if(piece[r][c]){
    board[y+r][x+c]=1;
   }
  }
 }
}

function clearLines(){
 for(let r=ROWS-1;r>=0;r--){
  if(board[r].every(cell=>cell===1)){
   board.splice(r,1);
   board.unshift(new Array(COLS).fill(0));
   r++;
  }
 }
}

function rotateMatrix(m){
 let result=[];
 for(let c=0;c<m[0].length;c++){
  result[c]=[];
  for(let r=m.length-1;r>=0;r--){
   result[c].push(m[r][c]);
  }
 }
 return result;
}

function rotatePiece(){
 let rotated=rotateMatrix(piece);
 if(!collide(0,0,rotated)){
  piece=rotated;
 }
 draw();
}

function moveLeft(){
 if(!collide(-1,0)) x--;
 draw();
}

function moveRight(){
 if(!collide(1,0)) x++;
 draw();
}

function moveDown(){
 if(!collide(0,1)){
  y++;
 }else{
  merge();
  clearLines();
  newPiece();
 }
 draw();
}

document.addEventListener("keydown",e=>{
 if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)){
    e.preventDefault();   // ← これがスクロールを止める
  }

  if(e.key==="ArrowLeft") moveLeft();
  if(e.key==="ArrowRight") moveRight();
  if(e.key==="ArrowDown") moveDown();
  if(e.key==="ArrowUp") rotatePiece();

});

setInterval(moveDown,500);

init();
newPiece();
draw();
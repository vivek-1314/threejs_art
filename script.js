gsap.registerPlugin(ScrollTrigger);
const frames = {
    currentindex: 0,
    maxindex: 637     
}

const imagesarr = [] ;
const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');
let imageloaded = 0;

function preload(){
    for(let i = 1 ; i <= frames.maxindex ; i++){
        const imgurl = `./images/frame_${i.toString().padStart(4,'0')}.jpeg`;
        const img = new Image();
        img.src = imgurl;
        img.onload = () => {
            imageloaded++;
            if(imageloaded === frames.maxindex){
                loadimg(frames.currentindex);
                animate();
            }
        };
        imagesarr.push(img);
    }
}

function loadimg(index){
    const img = imagesarr[index];
    canvas.width = window.innerWidth ;
    canvas.height = window.innerHeight ;

    const scalex = canvas.width / img.width ;
    const scaley = canvas.height / img.height ;

    const scale = Math.max(scalex,scaley);

    const newwidth = scale * img.width ;
    const newheight = scale * img.height ;

    const x = (canvas.width - newwidth) / 2 ;
    const y = (canvas.height - newheight) / 2 ; 

    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img,x,y,newwidth,newheight);
}

function animate(){
    var tl = gsap.timeline({
        scrollTrigger:{
            trigger:'.parent',
            start:'top top',
            end: 'bottom top',
            scrub:2 ,
        }
    })

    tl.to(frames, {
        currentindex: frames.maxindex,
        onUpdate: function () {
            loadimg(Math.floor(frames.currentindex)); // Clamp index
        }
    })
}

preload();


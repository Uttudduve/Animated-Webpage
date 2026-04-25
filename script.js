function page1Animation(){
    let tl1 = gsap.timeline();

tl1.from(".nav h2",{
    y:-20,
    duration:1,
    delay:0.25,
    opacity:0,
})

tl1.from(".side h4,.side button",{
    y:-20,
    duration:1,
    opacity:0,
    stagger:0.15
})


tl1.from(".part1",{
    x:-100,
    duration:1,
    opacity:0,
},"-=1")


tl1.from(".part2",{
    x:100,
    duration:1,
    opacity:0,
},"-=1")

tl1.from(".center img",{
    y:-20,
    duration:0.6,
    opacity:0,
    stagger:0.15
})
}

page1Animation();

function page2Animation(){
    let tl2 = gsap.timeline({
        scrollTrigger:{
            trigger:".services",
            scroller:"body",
            start:"top 40%",
            end:"top -50%",
            scrub:2,
        }
    })
    
    tl2.from(".services",{
        y:-20,
        opacity:0,
        duration:0.2,
    })
    
    tl2.from(".box .left1",{
        x:-100,
        opacity:0,
        duration:1,
    },"a")
    
    tl2.from(".box .right1",{
        x:100,
        opacity:0,
        duration:1,
    },"a")
    tl2.from(".box .left2",{
        x:-100,
        opacity:0,
        duration:1,
    },"b")
    
    tl2.from(".box .right2",{
        x:100,
        opacity:0,
        duration:1,
    },"b")
    tl2.from(".box .left3",{
        x:-100,
        opacity:0,
        duration:1,
    },"c")
    
    tl2.from(".box .right3",{
        x:100,
        opacity:0,
        duration:1,
    },"c")
}

page2Animation();


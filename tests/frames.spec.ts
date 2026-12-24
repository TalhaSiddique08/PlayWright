/* 
An Inline frame is an HTML element that allows us to embed another HTML doc within current doc.
Iframes are commonly used to embed external content such as vids,maos, or other web pages into a web page
*/

import {test,expect, Frame} from "@playwright/test";

test("Handling Frames", async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");

    //total number of frames on page
    const frames= page.frames(); // array of frames
    console.log("Number of frames:",frames.length);
    
    // Approach 1: Using page.frame()
    /*const frame1=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1"});
    
    if(frame1){
        //await frame1.locator("[name='mytext1']").fill('Hello');
        await frame1.fill("[name='mytext1']","Hello");
        await page.waitForTimeout(2000);
    }
        */


    // Approach 2: Using frameLocator() It locates the frame with any attribute.

    const ip=page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
    await ip.fill("John");
    await page.waitForTimeout(2000);
})

test.only("Handling Inner Frames", async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});

    if(frame3){
        await frame3.locator("[name='mytext3']").fill("Welcome");

        const childFrame = frame3.childFrames(); // Gives array of child frames
        console.log("Child frame inside Frame 3:", childFrame.length); // Gives number of inner/child frames
        const radio = childFrame[0].getByLabel("I am a human");
        await radio.check(); //Selects radio button
        await expect(radio).toBeChecked();
    }
    else{
        console.log("Frame Not Found!")
    } 
})

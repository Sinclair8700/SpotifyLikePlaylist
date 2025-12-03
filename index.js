// ==UserScript==
// @name         New Userscript
// @namespace    http://tampermonkey.net/
// @version      2025-12-03
// @description  try to take over the world!
// @author       You
// @match        https://open.spotify.com/playlist/3sBekPF41df9Dzqur4ZaaW?si=419b5ef212c44a54&nd=1&dlsi=6ee6ff004b4c46ba
// @icon         https://www.google.com/s2/favicons?sz=64&domain=spotify.com
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function gatherButtons() {
        return Array.from(document.querySelectorAll("[aria-label='Add to Liked Songs']"))
    }
    function sleep (time) {
        return new Promise((resolve) => setTimeout(resolve, time));
    }
    function getScrollBox() {
        return document.querySelector('[data-overlayscrollbars-viewport="scrollbarHidden overflowXHidden overflowYScroll"]')
    }
    function isScrollAtBottom(scrollBox) {
        if (!scrollBox) return false;

        // The element is at bottom if:
        // scrollTop + clientHeight >= scrollHeight - 1
        return (
            scrollBox.scrollTop + scrollBox.clientHeight >= scrollBox.scrollHeight - 1
        );
    }
    function scrollDownSongs() {
        let scroll_box = getScrollBox()

        if(!scroll_box){
            console.log("could not find scroll box")
            return
        }

        console.log("scrolling")

        scroll_box.scrollTo(0, scroll_box.scrollTop + 480)
        console.log("scrolled", scroll_box.scrollTop)

    }
    function likeCurrentSongs() {
        console.log("liking available songs")
        try{
            let buttons = gatherButtons()

            console.log("buttons to like: %d", buttons.length)

            if(buttons.length == 0 && isScrollAtBottom(getScrollBox()) ){
                return
            }

            console.log("liking songs !")

            buttons.forEach((button) => {

                button.click()
                console.log("liked a song")

            })
            sleep(75).then(scrollDownSongs)
            sleep(500).then(likeCurrentSongs)
        }
        catch(exc)
        {
            console.error(exc)
        }

    }

    sleep(5000).then(() => {
        console.log("first check")
        try{
            let check_for_buttons = setInterval(() => {
                if(gatherButtons().length > 0){
                    console.log("found songs to like, lets go")
                    likeCurrentSongs()
                    clearInterval(check_for_buttons)
                }else{
                    console.log("no songs found, scroll down")
                    scrollDownSongs()
                }

            }, 500)
        }
        catch(exc) {
            console.error(exc)
        }
    })




    // Your code here...
})();

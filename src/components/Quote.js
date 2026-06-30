function randomNumber(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
    // rnd * (20 - 2) + 1
    // (0 ... 1) * 18 + 1
    // 0,5 * 18 + 1 => 9 + 1 => 10
    // 0,75 * 18 + 1 => 13,5 + 1 => 14,5 => 14 (Math.floor())
};

//const sleep = ms => new Promise(r => setTimeout(r, ms));
let response;
let quote;

try {
    //await sleep(5000);

    response = await fetch('https://dummyjson.com/quotes/' + randomNumber(1, 40));
    // alt: fetch('https://dummyjson.com/quotes/random');
    quote = await response.json();
    console.log("Quote component fetched from dummyjson.com/quotes:");
    console.log(quote);
} catch (error) {
    console.error(error);
} finally {
    console.log("Quote fetch done!");
}


export default function Quote() {
    return (
        <div id="quote">
            <div className="quote-content-space">
                <section className="quote-section">
                    <div className="quote-box">
                        <span><em>&ldquo;{ quote.quote }</em>&rdquo;<br/>
                        &#8212;{ quote.author }</span>
                    </div>
                </section>
            </div>
        </div>
    );
};


// backup
<div>
https://www.npmjs.com/package/react-loading-skeleton

import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
</div>
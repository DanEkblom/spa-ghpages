const response = await fetch('https://dummyjson.com/quotes/random');
const quote = await response.json();
console.log("RandomQuote component fetched from dummyjson.com/quotes:");
console.log(quote);

export default function RandomQuote() {
    return (
        <div id="quote">
            <div className="quote-content-space">
                <section className="quote-section">
                    <div className="quote-box">
                        <span><em>&ldquo;{ quote.quote }</em>&rdquo;<br/>- { quote.author }</span>
                    </div>
                </section>
            </div>
        </div>
    );
};
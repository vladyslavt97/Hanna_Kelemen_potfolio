const theatre = [
    ["Juliet", "Romeo and Juliet, Pest Hungarian Theatre", "Károly Eperjes"],
    ["Cécile de Volanges", "Dangerous Liaisons, Operetta Theatre", "Csaba Kiss"],
    ["Roxie Hart", "Chicago, Sopron Petőfi Theatre", "Károly Eperjes"],
    ["Princess", "Stravinsky’s The Soldier’s Tale, national tour", "Tamás Ascher"],
    ["Yasha", "The Cherry Orchard, Royal Conservatoire of Scotland", "Hugh Hodgart"],
    ["Marian", "The Apples Family, Royal Conservatoire of Scotland", "Peter Collins"],
];

const screen = [
    ["Marika Ábel", "Almost a Bride, feature film", "József Pacskovszky"],
    ["Piano Girl", "Those Who Stayed, feature film", "Barnabás Tóth"],
    ["Csinszka", "Fading in the Embrace, theatre film at Madách Theatre", "Ádám Horgas"],
    ["Zoé", "Caravan, short film", "Szonja Szabó"],
    ["Vörös", "Who Are You, RTL+ series"],
    ["Hanna", "What Are We Waiting For?, short film", "Márton Csukás"],
    ["Orsi", "Orsi and Tensinham, short film", "Fanny Szilágyi"],
    ["Franciska", "Falcons, short film", "Szonja Szabó"],
    ["The Model", "Edge of the Horizon, Groove Armada music video", "Theano Kapareli"],
    ["The Girl", "Hawlin, music video", "Dalma Franciska"],
];

export default function EngBio() {
    return (
        <div className="bio-text">
            <section className="bio-intro">
                <h2>From music to acting</h2>
                <p>Hanna was born in Kaposvár on 19 May 2003 into a family of musicians. She won first place at the National Budapest Piano Competition in 2014 and began studying at Margit Földessy’s art school in 2016.</p>
                <p>Her first leading role in a feature film was Marika Ábel in József Pacskovszky’s <cite>Almost a Bride</cite>. She received a best actress nomination at the Mozgókép Festival.</p>
            </section>
            {[
                { title: "Theatre credits", credits: theatre },
                { title: "Screen credits", credits: screen },
            ].map(({ title, credits }) => (
                <section key={title}>
                    <h2>{title}</h2>
                    <dl className="credits-list">
                        {credits.map(([role, production, director]) => (
                            <div key={role}>
                                <dt>{role}</dt>
                                <dd>{production}{director && <span>Directed by {director}</span>}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
            <section>
                <h2>Other stage work</h2>
                <p>Hanna played Nina in Chekhov’s <cite>The Seagull</cite> at Enikő Eszenyi’s masterclass in Csenger, Hungary.</p>
                <p>She played the Wife in Imre Kertész’s <cite>Kaddish for an Unborn Child</cite>, a ten-performance tour with two actors and five musicians commemorating the 80th anniversary of the Hungarian Holocaust.</p>
            </section>
        </div>
    );
}

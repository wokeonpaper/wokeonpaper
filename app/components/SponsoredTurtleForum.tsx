import Image from "next/image"

const REGISTER_URL = "https://forms.gle/vpgLHNGmmrkycbAh7"

export default function SponsoredTurtleForum() {
  return (
    <section className="sponsored" id="sponsored" aria-labelledby="sponsored-heading">
      <div className="sponsored-inner">
        <span className="sponsored-tag">#Sponsored</span>

        <div className="sponsored-art" aria-hidden="true">
          <Image src="/sponsored/turtle-forum.png" alt="" width={400} height={400} />
        </div>

        <div className="sponsored-copy">
          <p className="sponsored-kicker">Turtle Forum · Bengaluru &apos;27</p>
          <h2 id="sponsored-heading">
            Slow down. Think deeply. Speak honestly.
          </h2>
          <p className="sponsored-lede">
            A three day residential bootcamp for development practitioners who want to rethink
            nonprofit communication, making it participatory, honest and community led instead of
            performative and algorithm led.
          </p>

          <ul className="sponsored-facts">
            <li>
              <strong>11 to 13 March 2027</strong>
              <span>Bengaluru, 3 days and 2 nights</span>
            </li>
            <li>
              <strong>₹19,990 early bird</strong>
              <span>Closes 6 Jan 2027. Instalments available.</span>
            </li>
            <li>
              <strong>Stay, meals and sessions</strong>
              <span>Plus movie and open mic nights</span>
            </li>
          </ul>

          <div className="sponsored-ctas">
            <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer sponsored" className="hero-button">
              Register now →
            </a>
            <a
              href="https://turtleforum.org"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="sponsored-textlink"
            >
              turtleforum.org
            </a>
          </div>
        </div>
      </div>

      <p className="sponsored-note">
        Get your workshops listed here. Write to{" "}
        <a href="mailto:wokeonpaper@gmail.com?subject=Get%20my%20workshop%20listed">
          wokeonpaper@gmail.com
        </a>
      </p>
    </section>
  )
}

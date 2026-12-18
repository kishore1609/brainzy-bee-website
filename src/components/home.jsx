import React from "react";
import "./home.css";

function Home() {
  return (
    <section className="home-section" id="home">

      <div className="video-alert">
        <span>👇</span>

        <span>
          Watch this video now before wasting
          your money and time somewhere
        </span>

        <span>👇</span>
      </div>

  
<div className="home-video-section">
  <div className="home-video">
    <video controls playsInline preload="metadata" poster="/images/video-thumbnail.jpg">
      <source src="/videos/home-video.MP4" type="video/mp4" />
      Your browser does not support video playback.
    </video>
  </div>
</div>

    </section>
  );
}

export default Home;
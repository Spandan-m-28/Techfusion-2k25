import { useEffect, useRef } from "react";
import Nav from "./Components/nav";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import TiltedCard from "./Components/TiltedCard";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
  const landingRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);
  const fourthRef = useRef(null);
  const fifthRef = useRef(null);

  const cardData = [
    {
      title: "AWS",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMG6QtFiFWPugbhk_Exio8BSEfzAdjulSwlg&s",
    },
    {
      title: "Azure",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZrV8Fj3U21ZT5oU6s3fPi0H_KRWcEBYFm_g&s",
    },
    {
      title: "GCP",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk_UV6R37Wr8KQmdDFKwe3XoeEJ6k6qQ60PA&s",
    },
    {
      title: "Docker",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOaZtKk2p9eVxF4bY_x8sHkUsW0wZLbiAqhw&s",
    },
    {
      title: "Kubernetes",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQilBbxpnY6ZXoMwAAqCz0M6jGm4udnX20ZGw&s",
    },
    {
      title: "Linux",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9d9iMP2fIx6fAc3uErbqF7HbVbRAZy-Wy8A&s",
    },
    {
      title: "Python",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8LxjQfVfqg6Cuz5t5QmQubKP7YHg2TYpP_g&s",
    },
    {
      title: "Java",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4VHwrcm8P_pM3t0EZFVRs3OxlkDOnqlmcnw&s",
    },
    {
      title: "React",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSzLwHLOqLaOZMHJ_J7X7QInVqE9MNJxyQfg&s",
    },
    {
      title: "Node.js",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNLjMPUsLgeEJvwUGAzvhEYWKNrDjHoXUt1Q&s",
    },
  ];

  const cards = [
    {
      imageSrc:
        "https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58",
      altText: "Kendrick Lamar - GNX Album Cover",
      title: "Kendrick Lamar - GNX",
      textContent:
        "This is Kendrick Lamar's GNX album cover with some description.",
    },
    {
      imageSrc:
        "https://i.scdn.co/image/ab67616d0000b27335b28ec4355f7eebfdfc31d52",
      altText: "J. Cole - The Off-Season",
      title: "J. Cole - The Off-Season",
      textContent:
        "The Off-Season showcases J. Cole's lyrical mastery and storytelling.",
    },
    {
      imageSrc:
        "https://i.scdn.co/image/ab67616d0000b2739b0ed2236b9e6b7d41cdbb0b",
      altText: "Drake - Scorpion",
      title: "Drake - Scorpion",
      textContent: "Scorpion by Drake mixes rap and R&B into a double album.",
    },
    {
      imageSrc:
        "https://i.scdn.co/image/ab67616d0000b27361a6e47a8c5e54d61f87f3ac",
      altText: "Travis Scott - Utopia",
      title: "Travis Scott - Utopia",
      textContent:
        "Utopia is Travis Scott's latest experimental hip-hop project.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ✅ Create smooth scrolling
      ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.5,
        effects: true,
      });

      // Landing page pin
      ScrollTrigger.create({
        trigger: landingRef.current,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
      });

      // Blur landing section when second section slides over it
      gsap.fromTo(
        landingRef.current,
        { filter: "blur(0px)" },
        {
          filter: "blur(8px)",
          scrollTrigger: {
            trigger: secondRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
        }
      );

      // Second section pin
      ScrollTrigger.create({
        trigger: secondRef.current,
        start: "top top",
        end: "bottom+=100% top",
        pin: true,
        pinSpacing: false,
      });

      // Blur second section when third section slides over it
      gsap.fromTo(
        secondRef.current,
        { filter: "blur(0px)" },
        {
          filter: "blur(8px)",
          scrollTrigger: {
            trigger: thirdRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
        }
      );

      // Third section slides in
      gsap.fromTo(
        thirdRef.current,
        { x: "-100%" },
        {
          x: "0%",
          scrollTrigger: {
            trigger: thirdRef.current,
            start: "top bottom",
            end: "top top+=100%",
            scrub: true,
          },
        }
      );

      // Third section pin
      ScrollTrigger.create({
        trigger: thirdRef.current,
        start: "top top",
        end: "bottom+=100% top",
        pin: true,
        pinSpacing: false,
      });

      // Blur third section when fourth section slides over it
      gsap.fromTo(
        thirdRef.current,
        { filter: "blur(0px)" },
        {
          filter: "blur(8px)",
          scrollTrigger: {
            trigger: fourthRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
        }
      );

      // Fourth section slides in
      gsap.fromTo(
        fourthRef.current,
        { x: "-100%" },
        {
          x: "0%",
          scrollTrigger: {
            trigger: fourthRef.current,
            start: "top bottom",
            end: "top top+=100%",
            scrub: true,
          },
        }
      );

      // 🔥 Animate cards inside the 4th section
      const cards = fourthRef.current.querySelectorAll(".sponsor-card");
      gsap.from(cards, {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: fourthRef.current,
          start: "top 80%",
          end: "top 20%",
          toggleActions: "play none none reverse",
        },
      });

      // Fourth section pin
      ScrollTrigger.create({
        trigger: fourthRef.current,
        start: "top top",
        end: "bottom+=100% top",
        pin: true,
        pinSpacing: false,
      });

      // Blur fourth section when fifth section slides over it
      gsap.fromTo(
        fourthRef.current,
        { filter: "blur(0px)" },
        {
          filter: "blur(8px)",
          scrollTrigger: {
            trigger: fifthRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 1,
          },
        }
      );

      // ✅ Fifth section slides in from left while fourth pinned
      gsap.fromTo(
        fifthRef.current,
        { x: "-100%" },
        {
          x: "0%",
          scrollTrigger: {
            trigger: fifthRef.current,
            start: "top bottom",
            end: "top top+=100%",
            scrub: true,
          },
        }
      );

      gsap.to("#flyingImage", {
        y: -20,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "power1.inOut",
        boxShadow: "0px 25px 40px rgba(0,0,0,0.3)",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Nav />

          {/* Landing */}
          <section
            ref={landingRef}
            className="relative h-screen w-full bg-[url('https://res.cloudinary.com/dmeicehn2/image/upload/v1757958988/Black_and_Blue_Photo_Centric_Solar_System_Astronomy_Presentation_yvs9tp.png')] bg-no-repeat bg-center bg-black/80 flex items-center justify-center text-white"
          >
            <p>TEchfusion</p>
          </section>

          {/* Second Section - About Techfusion */}
          <section ref={secondRef} className="h-screen bg-amber-200 ">
            <p className="text-4xl pt-8 text-center font-bold">About Us</p>
            <div className="flex items-center gap-6 w-[80vw] mx-auto">
              <div className="mt-24">
                <p className="text-5xl font-bold ">Techfusion 2k25</p>
                <p className="mt-8 text-xl w-[70%]">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Illum quae amet mollitia libero nam doloribus in vero
                  aspernatur. Recusandae aliquam, iure dignissimos esse, odio
                  laudantium sint reprehenderit quo aliquid nisi, adipisci dolor
                  illum! Aut accusantium nulla blanditiis unde, consequuntur
                  voluptates debitis explicabo non voluptatum recusandae
                  molestias, doloremque nihil libero aperiam reprehenderit,
                  error ipsum et sunt exercitationem ut reiciendis repellat.
                  Modi.
                </p>
              </div>
              <div>
                <img
                  className="rounded-full mx-auto shadow-xl mt-20"
                  src="https://s.tmimgcdn.com/scr/1200x750/473700/i-3d-techfusion-logo-template_473746-original.jpg"
                  alt="hsifs"
                  id="flyingImage"
                />
              </div>
            </div>
          </section>

          {/* Third Section - Events */}
          <section
            ref={thirdRef}
            className="min-h-screen bg-amber-400 flex flex-wrap items-center justify-center gap-8 p-10"
          >
            {cards.map((card, index) => (
              <TiltedCard
                key={index}
                imageSrc={card.imageSrc}
                altText={card.altText}
                title={card.title}
                textContent={card.textContent}
                containerHeight="300px"
                containerWidth="600px"
                scaleOnHover={1.1}
                rotateAmplitude={12}
              />
            ))}
          </section>

          {/* Fourth Section Sponsers */}
          <section ref={fourthRef} className="min-h-screen bg-gray-900 pb-64">
            <p className="text-center text-4xl pt-7">Our Sponsers</p>
            <div className="flex flex-wrap gap-6 mt-16 w-[70vw] mx-auto">
              {cardData.map((card, index) => (
                <div
                  key={index}
                  className="sponsor-card bg-amber-500 flex items-center gap-8 w-80 rounded-xl p-4"
                >
                  <div>
                    <img
                      className="rounded-full h-24"
                      src={card.img}
                      alt={card.title}
                    />
                  </div>
                  <div className="text-2xl">{card.title}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ✅ Fifth Section Footer */}
          <section
            ref={fifthRef}
            className="h-[35vh] bg-white text-black flex items-center justify-between"
          >
            <div className="flex items-center">
              <img
                src="/src/assets/sait.png"
                className="h-60 ml-7 my-auto"
                alt="LOGO"
              />
              <div className="text-9xl">SAIT</div>
            </div>
            <div className="flex flex-col mr-40 gap-5">
              <div className="flex mr-9 items-center gap-3.5">
                <img src="/phone.svg" alt="Phone" className="h-10" />
                <a className="cursor-pointer">+91-1234567890</a>
              </div>
              <div className="flex mr-9 items-center gap-3.5">
                <img src="/insta.svg" alt="Instagram" className="h-12" />
                <a className="cursor-pointer">Instagram</a>
              </div>
              <div className="flex mr-9 items-center gap-3.5">
                <img src="/facebook.svg" alt="Facebook" className="h-13" />
                <a className="cursor-pointer">Facebook</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default App;

// src/components/Gallery.jsx
import React from "react";

const Gallery = () => (
  <section id="GallerySection">
    {/* Extended Overlays */}
    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
      <div className="GalleryExExtend" id={`GalleryExExtend${i}`} key={`extend-${i}`}>
        <div className="GalleryExExtendCloseButton" data-close={i}></div>
        <img
          className="GalleryImg"
          src={getGalleryImgUrl(i)}
          alt="website"
        />
      </div>
    ))}

    <div className="GalleryOverlay" id="GalleryOverlay1">
      {Array.from({ length: 13 }).map((_, i) =>
        i === 12 ? (
          <div className="GalleryEx" id="GalleryEx13" key="GalleryEx13" />
        ) : (
          <div className="GalleryEx" id={`GalleryEx${i + 1}`} key={`GalleryEx${i + 1}`}>
            <img
              className="GalleryImg"
              src={getGalleryImgUrl(i + 1)}
              alt="website"
            />
          </div>
        )
      )}
    </div>
    <div className="GalleryOverlay" id="GalleryOverlay2" />
    <div className="GalleryOverlay" id="GalleryOverlay3" />
    <div className="GalleryOverlay" id="GalleryOverlay4" />
    <div className="GalleryOverlay" id="GalleryOverlay5" />
  </section>
);

// Helper-Funktion für die Bild-URLs
function getGalleryImgUrl(i) {
  const urls = {
    1: "https://static.wixstatic.com/media/5c17d2_e9596c148ce14b0585c6eaa367e12b9d~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/labs_noomoagency_com_(SoS).png",
    2: "https://static.wixstatic.com/media/5c17d2_c1f2413e3fad44958623f089aca60f9f~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/elenaborisova_life_(SoS).png",
    3: "https://static.wixstatic.com/media/5c17d2_d9f0b93dadb6420d9ff0e9001c3fa8b8~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/thelinestudio_com_(SoS)%20(1).png",
    4: "https://static.wixstatic.com/media/5c17d2_9cc86a71a46249c79f58907c668f267a~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/moonbeam_network_(SoS).png",
    5: "https://static.wixstatic.com/media/5c17d2_063aee949e004fcdb95000a8cdee49fc~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/juliamicelipitta_com_Work(SoS).png",
    6: "https://static.wixstatic.com/media/5c17d2_1b61c3f9b7184871b42af065b1f01c17~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/sneaker_de_en(Sos).png",
    7: "https://static.wixstatic.com/media/5c17d2_3f79ebf0f1834353b7c6c957748bed77~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/www_joinmita_com_(Sos)%20(1).png",
    8: "https://static.wixstatic.com/media/5c17d2_fc4ed65d50244ffdad52d7c04f1496a4~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/lafour_com_(SoS).png",
    9: "https://static.wixstatic.com/media/5c17d2_a65ce7f856b34fa286717918e77ee975~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/www_galleryfortheages_com_(SoS).png",
    10: "https://static.wixstatic.com/media/5c17d2_5058fef583514d6893711dc9cfe73ab1~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/www_offf_barcelona_(SoS).png",
    11: "https://static.wixstatic.com/media/5c17d2_5c7e57494d624b9ab3d0822b71b6e076~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/www_brickstudio_nyc_(SoS).png",
    12: "https://static.wixstatic.com/media/5c17d2_0dab41d5805a48e6a8e3583ae4f05b40~mv2.png/v1/fill/w_1397,h_775,al_c,q_90,enc_avif,quality_auto/mynasnacks_com_(SoS).png",
  };
  return urls[i] || "";
}

export default Gallery;

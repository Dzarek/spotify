import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import PlayPause from "./PlayPause";
import { playPause, setActiveSong } from "../redux/features/playerSlice";
import {
  useGetTopChartsQuery,
  useGetTopArtistsQuery,
} from "../redux/services/shazamCore";

const TopChartCard = ({ song, i }) => {
  return (
    <div className="w-full flex flex-row itemx-center hover:bg-[#4c426e] py-2 p-4 rounded-lg cursor-pointer mb-2">
      {song.attributes.name}
    </div>
  );
};

const TopPlay = () => {
  const dispatch = useDispatch();
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { data } = useGetTopChartsQuery();
  // const { data: data2 } = useGetTopArtistsQuery();
  const divRef = useRef(null);
  const topPlays = data?.slice(0, 5);
  // console.log(data2);

  useEffect(() => {
    divRef.current.scrollIntoView({ behavior: "smooth" });
  });

  const handlePlayClick = () => {
    // console.log({ song, data, i });
    dispatch(setActiveSong({ song, data, i }));
    dispatch(playPause(true));
  };

  const handlePauseClick = () => {
    dispatch(playPause(false));
  };

  const ArtistImg = ({ song }) => {
    const artistId = song?.relationships?.artists?.data[0]?.id;

    const { data, isLoading, error } = useGetTopArtistsQuery(artistId);
    if (isLoading) return <p>Ładowanie...</p>;
    if (error) return <p>Błąd: {error.message}</p>;
    if (!data) return null; // zabezpieczenie
    if (data) {
      return (
        <img
          src={data?.data[0]?.attributes?.artwork?.url}
          alt={data?.data[0]?.attributes?.name}
          className="rounded-full w-full object-cover"
        />
      );
    }
  };

  return (
    <div
      ref={divRef}
      className="xl:ml-6 ml-0 xl:mb-0 mb-6 flex-1 xl:max-w-[500px] max-w-full flex flex-col"
    >
      <div className="w-full flex flex-col">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-white font-bold text-2xl">Top Charts</h2>
          <Link to="/top-charts">
            <p className="text-gray-300 text-base cursor-pointer">See more</p>
          </Link>
        </div>
        <div className="mt-4 flex flex-col gap-1">
          {topPlays?.map((song, i) => {
            return <TopChartCard key={song.id} song={song} i={i} />;
          })}
        </div>
      </div>
      <div className="w-full flex flex-col mb-8">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-white font-bold text-2xl">Top Artists</h2>
          <Link to="/top-artists">
            <p className="text-gray-300 text-base cursor-pointer">See more</p>
          </Link>
        </div>
        <Swiper
          slidesPerView="auto"
          spaceBetween={15}
          freeMode
          centeredSlides
          centeredSlidesBounds
          modules={[FreeMode]}
          className="mt-4"
        >
          {topPlays?.map((song, i) => {
            return (
              <SwiperSlide
                key={song?.id}
                style={{ width: "25%", height: "auto" }}
                className="shadow-lg rounded-full animate-slideright"
              >
                <Link
                  to={`/artists/${song?.relationships?.artists?.data[0]?.id}`}
                >
                  <ArtistImg song={song} />
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default TopPlay;

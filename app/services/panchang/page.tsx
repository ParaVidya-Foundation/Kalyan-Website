"use client";

import PanchangApp from "@/components/store/panchang/panchangapp";
import PanchangHero from "@/components/store/panchang/panchanghero";
import Choghadiya from "@/components/store/panchang/chogadiya";
import HinduCalendar from "@/components/store/panchang/HinduCalendar";
import ExplorePanchang from "@/components/store/panchang/explorePanchang";


export default function PanchangPage() {
  return (
    <div>
       <PanchangHero />
     <PanchangApp />
     <HinduCalendar />
     <Choghadiya />
     <ExplorePanchang />
    </div>
  );
}
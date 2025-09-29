import type { StaticImageData } from "next/image";
import Image from "next/image";

interface HeroProps {
  title: string;
  imgAlt: string;
  imgData: StaticImageData;
}

export default function Hero(props: HeroProps) {
    return (
        <div className="relative h-32">
            <div className="absolute -z-10 inset-0">
                <Image 
                    src={props.imgData} 
                    alt={props.imgAlt} 
                    fill 
                    style={{ objectFit: 'cover' }}
                />
                <div className="absolute inset-0 bg-gradiant-to-r from-slate-900 "></div>
            </div>
        </div>
    )
}
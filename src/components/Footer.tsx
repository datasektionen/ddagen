import Link from "next/link";
import { useRouter } from "next/router";
import { useLocale } from "@/locales";

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  const router = useRouter();

  return (
    <Link
      className={router.pathname == encodeURI(href) ? "text-cerise" : ""}
      href={href}
    >
      {children}
    </Link>
  );
}

export default function Footer() {
  const { footer } = useLocale();
  const hasMainSponsor = false;

  return (
    <footer className="
      bg-fill bg-verydarkblue
      min-h-[600px] md:min-h-[300px] 
      flex flex-grow
      overflow-hidden
    ">
      <div className="
        relative flex flex-col w-full h-auto md:h-[300px] pt-[20px] md:pt-[40px]
        md:flex-row items-center md:items-stretch md:justify-between lg:px-[100px] md:px-[20px]
      ">
        <div className="
          flex flex-col border-[#636363]  pl-[15%] md:pl-[0px] max-md:pt-4 md:border-r-[1px] 
          md:pr-[20px] md:order-first w-[95%] md:w-max md:items-center h-[300px] md:h-[200px] order-last 
        ">
          <p className="w-[220px] md:w-[230px] font-bold text-[#DADADA] text-xs md:pr-[20px]">
            {footer.header}
          </p>
          <p className="w-[180px] mb-7 text-[#DADADA] text-xs md:w-[228px]">
            {footer.about}
          </p>

          <div className="flex md:pr-[30px]">
            <a target="_blank" href="https://datasektionen.se/">
              <img
                src="/img/shield.svg"
                className="hover:brightness-50 h-[50px] md:h-[50px] mr-[10px] mt-[0px] "
              ></img>
            </a>
            <a target="_blank" href="https://ddagen.se/">
              <img
                src="/img/dFluga.svg"
                className="hover:brightness-50 h-[50px] md:h-[50px] pb-[0px] pr-[0px]"
              ></img>
            </a>
          </div>
        </div>
        <div className="hidden md:flex md:flex-col items-center md:px-[25px] lg:px-[80px]">
          {hasMainSponsor ?
           <>
            <p className="text-center text-white md:text-md lg:text-lg font-thin mb-4">{footer.sponsorText}</p>
            <a target="_blank" href={footer.sponsorLink} className="duration-200 ease hover:brightness-75 cursor-pointer">
              <img className="h-full max-h-[150px]" src="/img/partners/ericsson_logo_white.svg"></img>
            </a>
           </> : 
           <p className="text-center text-white md:text-md lg:text-lg font-thin mt-5">{footer.notDecided}</p>
          }
        </div>
        <div className="flex flex-col md:border-l-[1px] border-[#636363] pb-[0px] md:pl-[40px] w-[95%] md:w-max h-[200px]">
          <div className="px-[15%] md:px-0 flex justify-between border-b-[0.5px] border-[#636363] md:h-[40px] mb-3 md:w-[130px]">
            <a
              target="_blank"
              href="https://se.linkedin.com/company/kongligddagen"
            >
              <img
                src="/img/linkedinLogo.svg"
                className="duration-200 ease hover:brightness-50 mb-2 h-[30px] md:h-[30px] md:mr-[6px]"
              ></img>
            </a>
            <a
              target="_blank"
              href="https://www.instagram.com/ddagenkth/?hl=en"
            >
              <img
                src="/img/instagramLogo.svg"
                className="duration-200 ease hover:brightness-50 h-[30px] md:h-[30px] md:mr-[0px]"
              ></img>
            </a>
            <a
              target="_blank"
              href="https://www.facebook.com/kongligddagen/?locale=sv_SE"
            >
              <img
                src="/img/fbLogo.svg"
                className="duration-200 ease hover:brightness-50 h-[30px] md:h-[30px]"
              ></img>
            </a>
          </div>
          <div className="
            border-b-[0.5px] md:border-b-[0px] border-[#636363] pb-4 mb-2 
            grid md:auto-cols-max gap-x-1 text-xs text-[#dadada] px-[15%] md:px-0
          ">
            <p className="font-bold text-xs text-white lg:col-span-2 md:col-span-1 sm:col-span-2">
              {footer.contactHeader}
            </p>
            <span>{footer.responsible}:</span>
            <a className="text-cerise" href="mailto:ansvarig@ddagen.se">ansvarig@ddagen.se</a>
            <span>{footer.salesGroup}:</span>
            <a className="text-cerise" href="mailto:sales@ddagen.se">sales@ddagen.se</a>
          </div>
        </div>
        <div className="flex flex-col border-b-[0.5px] md:border-b-[0px] border-[#636363] w-[95%] pb-6 md:hidden mb-2 px-[15%]">
          {hasMainSponsor ?
          <>
          <p className="text-white text-md font-thin">{footer.sponsorText}</p>
          <a target="_blank" href={footer.sponsorLink} className="w-fit p-4 pl-0 duration-200 ease hover:brightness-75 cursor-pointer">
            <img className="h-[125px]" src="/img/partners/ericsson_logo_white.svg"></img>
          </a> </> :
          <p className="text-center text-white text-md font-thin mb-4">{footer.notDecided}</p>
          }
        </div>
      </div>
    </footer>
  );
}

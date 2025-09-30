// import { renderRichText } from "@storyblok/react";
import { StoryblokServerRichText } from "@storyblok/react/rsc";
import Image from "next/image";

export const Tour = (props: any) => {
  return (
    <main className="container mx-auto px-4 w-full pt-16 pb-16">
      <h1 className="text-3xl md:text-5xl font-bold">{props.blok.name}</h1>

      <Image className="mt-12 w-full" src={props.blok.main_image.filename} alt="" width={600} height={400} />
      
      <p className="mt-12 text-lg md:text-2xl leading-relaxed">
        {props.blok.introduction}
      </p>
      {/* <div
        className="prose md:prose-lg mt-16 max-w-none"
        dangerouslySetInnerHTML={{
          __html: renderRichText(props.blok.body) || "",
        }}
      ></div> */}

      <div className="prose md:prose-lg mt-16 max-w-none">
        <StoryblokServerRichText doc={props.blok.body} />
      </div>
    </main>
  );
};

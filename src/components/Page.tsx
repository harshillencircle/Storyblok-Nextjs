// import { StoryblokComponent } from "@storyblok/react";
import { StoryblokServerComponent } from "@storyblok/react/rsc";

export const Page = (params: any) => {
    return (
        <main>
            {params.blok.blocks.map((blok: any) => (
                <StoryblokServerComponent blok={blok} key={blok._uid} />
                // <StoryblokComponent blok={blok} key={blok._uid} />
            ))}
        </main>
    );
}

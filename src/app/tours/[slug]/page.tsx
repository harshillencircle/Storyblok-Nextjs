
import { getStoryblokApi, StoryblokStory } from "@storyblok/react/rsc";

export const generateStaticParams = async () => {
  const client = getStoryblokApi();
  const response = await client.getStories({
    content_type: "tour",
    version: process.env.NODE_ENV === "production" ? "draft" : "published",
  });
  return response.data.stories.map((story) => ({ slug: story.slug }));
};

const fetchTourPage = async (slug: string) => {
  const client = getStoryblokApi();

  const response = await client.getStory(`tours/${slug}`, {
    version: process.env.NODE_ENV === "production" ? "draft" : "published",
  });
  return response.data.story;
};

const TourPage = async (props: any) => {
  const { slug } = await props.params; 
  const story = await fetchTourPage(slug);
  // return <StoryblokServerComponent blok={story} />;
  return <StoryblokStory story={story} />;
};

export default TourPage;
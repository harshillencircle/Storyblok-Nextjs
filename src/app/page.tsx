import { getStoryblokApi, StoryblokStory } from "@storyblok/react/rsc";

export const dynamic = 'force-dynamic';
export const revalidate = 60; // Revalidate every 60 seconds

const fetchHomePage = async () => {
    const client = getStoryblokApi();
    const response = await client.getStory(`home`, {
        version: process.env.NODE_ENV === "development" ? "draft" : "published",
        resolve_relations: "recommended_tours.tours",
        resolve_level: 2,
    }); 
    return response.data.story;
}

const HomePage = async () => {
  const story = await fetchHomePage();
  return (
    <StoryblokStory story={story} />
  );
}

export default HomePage;
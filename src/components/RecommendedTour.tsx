import Link from "next/link";
import Image from "next/image";

export const RecommendedTour = (props: any) => {
    return (
            <div className="bg-white p-8 rounded-sm shadow">
                <Image 
                    className="!m-0 aspect-video object-cover w-full"
                    src={props.story.content.main_image.filename}
                    alt=""
                    width={600}
                    height={400}
                 />

                <div className="p-8">
                    <div className="flex gap-4 justify-between text-lg font-bold">
                        <h3 className="!m-0">{props.story.content.name}</h3>
                        <p className="!m-0">
                            {Number(props.story.content.price).toLocaleString("en-US", {
                                style: "currency",
                                currency: "TWD",
                                minimumFractionDigits: 0,
                            })}
                        </p>
                    </div>
                    <p className="!mt-0 text-gray-700 uppercase font-bold mt-2 text-sm tracking-wide">{props.story.content.location}, Taiwan</p>
                    <Link className="font-bold text-base mt-8 block underline" href={`/${props.story.full_slug}`}>View Tour</Link>
                </div>
            </div>
    );
}
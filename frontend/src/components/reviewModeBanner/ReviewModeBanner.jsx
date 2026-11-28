import { LuRefreshCw } from "react-icons/lu";

import {
    Banner,
    BannerContent,
    BannerTitle,
    BannerDescription
} from "./ReviewModeBanner.styles";

const ReviewModeBanner = () => {

    return (
        <Banner>
            <LuRefreshCw size={24} />
            <BannerContent>
                <BannerTitle>
                    Review Mode
                </BannerTitle>
                <BannerDescription>
                    Practise previously incorrect answers
                </BannerDescription>
            </BannerContent>
        </Banner>
    );
};

export default ReviewModeBanner;
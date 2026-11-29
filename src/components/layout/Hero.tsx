import heroIllustration from '../../assets/coins-with-bag.png'

function Hero(){
    return(
        /* Hero Section */
        <div>
            <section className="mb-4 flex items-center justify-between gap-8">
                <div className="min-w-0">
                    <h1 className="text-3xl font-extrabold tracking-tight text-blue-950 md:text-3xl lg:text-4xl">
                    Calculate Your TikTok Shop{' '}
                    <span className="bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-transparent">
                        Fees & Profit
                    </span>
                    </h1>

                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-blue-900 md:text-lg">
                    Calculate TikTok Shop selling fees, commission charges, product costs
                    and estimated profit before listing your products.
                    </p>
                </div>

                <div className="hidden shrink-0 items-center justify-center md:flex">
                    <img
                    src={heroIllustration}
                    alt="TikTok Shop fee calculator illustration showing a shopping bag and coins"
                    className="h-36 w-auto object-contain"
                    />
                </div>
            </section>
        </div>
    )
}

export default Hero
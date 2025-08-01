import { uiInterface } from "../assets"
import { Button } from "./button"
import { Container } from "./container"
import { Grid } from "./theme/hero"

export const Hero =()=>{
    return(
        <div className="relative">
            <Container className='relative z-10 pt-10 lg:py-16 space-y-16'>
                <div className="text-center max-w-2xl mx-auto px-16 lg:px-0 space-y-7">
                    <h1 className="hero">Build{''} <span className="bg-gradient-to-b from-p-3 to-p-2 bg-clip-text  text-transparent">Modern</span> {''} Sass for Startups</h1>
                    <p className="body-1 text-n-5">
                        A pseudo-latin text used in web design, layout, and printing in
                        place of things to emphasise layouts for previewing 
                    </p>
                    <Button theme='primary' href='/#princing'>
                        princing and Plans
                    </Button>
                </div>
                <img src={uiInterface} alt="UI interface illustration" />
            </Container>
            <Grid/>
        </div>
    )
}
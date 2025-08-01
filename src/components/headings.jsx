import { Container } from "./container"

export const Headings = ({title, subtitle})=>{
    return(
        <Container className={`py-5 lg:py-10`}>
            <div className="caption-1 text-n-5 text-center uppercase">{title}</div>
            <div className="h2 text-center">{subtitle}</div>
        </Container>
    )
}
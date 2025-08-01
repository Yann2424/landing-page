import { logoApp } from "../assets/index";
import { Button } from "./button";
import { Container } from "./container";
import { EllipseBlueBlur } from "./theme/Header";

export const Header = ()=>{
    return(
        <div className="border-b border-stroke-1">
            <Container className={`relative bg-n-9`}>
                <div className="relative z-10 flex items-center justify-between py-4 lg:py-6">
                    <img src={logoApp} alt="logo" width={104} height={32}/>
                    <Button theme='primary' >login</Button>
                </div>
                <EllipseBlueBlur/>
            </Container>
        </div>
    )
}
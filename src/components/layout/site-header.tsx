import Image from "next/image";

export function SiteHeader() {
    return (
        <header className="border-b border-white/10 bg-background">
            <div className="mx-auto flex min-h-20 max-w-[1600px] items-center gap-6 px-6">
                <Image
                    src="/logo.png"
                    alt="Next.js App"
                    width={1743}
                    height={436}
                    className="h-auto w-[200px]"
                    priority
                />
            </div>
        </header>
    );
}
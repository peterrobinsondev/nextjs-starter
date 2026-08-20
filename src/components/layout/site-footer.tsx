"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

const releaseNotes = [
    {
        version: "1.0.0",
        date: "1 August 2026",
        changes: [
            "Initial Next.js App MVP",
        ],
    },
];

export function SiteFooter() {
    const currentVersion = releaseNotes[0];

    return (
        <footer className="border-t border-border">
            <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 text-sm text-muted-foreground">
                <p>© {new Date().getFullYear()} Next.js App. Built by <a
                    href="https://peterrobinson.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground hover:text-primary transition-colors"
                >
                    Peter Robinson
                </a>.</p>

                <Dialog>
                    <DialogTrigger className="cursor-pointer transition-colors hover:text-foreground">
                        Version {currentVersion.version}
                    </DialogTrigger>

                    <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                            <DialogTitle>Next.js App Release Notes</DialogTitle>
                            <DialogDescription>
                                Updates and improvements made to Next.js App.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="max-h-[60vh] space-y-6 overflow-y-auto pr-2">
                            {releaseNotes.map((release) => (
                                <section key={release.version}>
                                    <div className="mb-3 flex items-baseline justify-between gap-4">
                                        <h3 className="font-semibold text-foreground">
                                            Version {release.version}
                                        </h3>

                                        <time className="text-xs text-muted-foreground">
                                            {release.date}
                                        </time>
                                    </div>

                                    <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                                        {release.changes.map((change) => (
                                            <li key={change}>{change}</li>
                                        ))}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </footer>
    );
}
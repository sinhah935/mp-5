"use client"
import { Textarea } from "@mui/joy";
import { Button, FormHelperText, TextField } from "@mui/material"
import { useState } from "react"
import {NewLink} from "@/types";
import createNewLink from "@/lib/createNewLink";
export default function NewLinkForm({append,existingLinks} : { append: (post: NewLink) => void; existingLinks: NewLink[]}) {
    const [url, setUrl] = useState("");
    const [alias, setAlias] = useState("");
    const [error, setError] = useState("");

    return (
        <form className="w-156 rounded-x1 p-4 bg-emerald-600 mb-10"
              onSubmit={
                  async (event) => {
                      event.preventDefault();
                      setError("");

                      const aliasExists = existingLinks.some( link => link.alias === alias);

                      if (aliasExists) {
                          setError("This alias already Exists");
                          return;
                      }
                      createNewLink(url, alias)
                          .then((newPost) => append(newPost))
                          .catch((err) => console.log(err));
                  }}
        >
            <TextField
                variant="filled"
                sx={{backgroundColor: "white", width: "100%"}}
                label="URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />
            <Textarea
                sx={{
                    padding: "0.5rem",
                    height: "100px",
                    width: "100%", borderRadius: 0,
                }}
                variant="soft"
                placeholder="ALIAS"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
            />

            {/*Capture if alias is already added*/}
            {error && (
                <FormHelperText sx={{ color: "red", fontWeight: "bold" }}>
                    {error}
                </FormHelperText>
            )}
            <div className="w-full flex justify-center color mt-10" >
                <Button
                    sx={{width: "80px",
                        backgroundColor: "green",   // set your custom color
                        "&:hover": {
                            backgroundColor: "lightgreen" // hover color
                        }}}
                    variant="contained"
                    type="submit"
                    disabled={url === "" || alias === ""}
                >
                    Create
                </Button>
            </div>
        </form>
    );
}
import type { FileHandler, FileTree } from "./type/fileType";

// nantik ini isinya file file yang untuk , di masukan ke Text Editor
export class Javascript implements FileHandler {
  projectName: string = "Web Route";
  /**
   * Kembalikan Structure folder dan ile untuk nav
   */
  getStructure(): FileTree {
    return {
      ".git": "",
      "main.js": this.mainJs(),
      src: {
        "route.js": this.routeJS(),
        router: {
          "home.js": "const home = ''",
          "home2.js": "const home2 = ''",
          home: {
            "header.js": "const header",
          },
        },
        model: { "model.js": "ini model fle" },
      },
    };
  }
  getProjectName(): string {
    return this.projectName;
  }

  isFile(file: string): boolean {
    return file.match(/\./) ? true : false; // cari tanda "."
  }

  /*
   * dapatkan isi file , dengan teknik ecursive traversal (DFS)
   * * example : this.getFile("main.js");  -> isi main.js
this.getFile("src/router/home/header.js"); -> "asasa"
this.getFile("src/model/model.js"); -> "ini model fle"

   */

  getFileByName(fileName: string, tree = this.getStructure()): string {
    for (const key in tree) {
      const value = tree[key];

      if (key === fileName && typeof value === "string") {
        return value;
      }

      if (typeof value === "object") {
        const found = this.getFileByName(fileName, value);
        if (found) return found;
      }
    }

    return "";
  }
  /*
   * Kembalikan Array dengan jenis jenis file
   */
  getFileToArray(): string[] {
    let structur: string = JSON.stringify(this.getStructure());
    console.info("structure string tree : ", structur);
    return structur
      .replace(/(?!\b[^.\s{}:]+\.[^.\s{}:]+\b)[^.\s{}:]+/g, "")
      .split("");
  }

  // FILE

  mainJs(): string {
    return `
const helllo = (say)=>{\n
console.info("hello"+say)\n
}


`;
  }

  routeJS(): string {
    return `
import expresss from "express";
let app = express();
`;
  }
}

export class Rust implements FileHandler {
  projectName: string = "Databse Engine";
  getStructure(): FileTree {
    return {
      ".git": "",
      src: {
        "main.rs": `fn main() {
    println!("Starting Rust Database Engine");
}`,
        "engine.rs": `pub struct Engine {
    pub name: String,
}

impl Engine {
    pub fn new(name: &str) -> Self {
        Engine { name: name.to_string() }
    }

    pub fn start(&self) {
        println!("Engine '{}' is running...", self.name);
    }
}`,
        "storage.rs": `pub struct Storage {
    pub records: Vec<String>,
}

impl Storage {
    pub fn new() -> Self {
        Storage { records: Vec::new() }
    }

    pub fn add(&mut self, record: &str) {
        self.records.push(record.to_string());
    }

    pub fn list(&self) {
        for r in &self.records {
            println!("{}", r);
        }
    }
}`,
        "query.rs": `pub fn execute(query: &str) {
    println!("Executing query: {}", query);
}`,
        "utils.rs": `pub fn log(msg: &str) {
    println!("[LOG] {}", msg);
}`,
      },
      ".gitignore": "target/\n*.rs.bk\n",
      "Cargo.toml": `[package]
name = "rust_db_engine"
version = "0.1.0"
edition = "2021"

[dependencies]
`,
      "Cargo.lock": "",
      "README.md":
        "# Rust Database Engine\n\nSimple Rust project for a database engine prototype.",
    };
  }
  getProjectName(): string {
    return this.projectName;
  }

  isFile(file: string): boolean {
    return file.match(/\./) ? true : false; // cari tanda "."
  }
  mainRs(): string {
    return `
fn main()->Result(){

}
`;
  }

  /*
   * dapatkan isi file , dengan teknik ecursive traversal (DFS)
   * * example : this.getFile("main.js");  -> isi main.js
this.getFile("src/router/home/header.js"); -> "asasa"
this.getFile("src/model/model.js"); -> "ini model fle"

   */

  getFileByName(fileName: string, tree = this.getStructure()): string {
    for (const key in tree) {
      const value = tree[key];

      if (key === fileName && typeof value === "string") {
        return value;
      }

      if (typeof value === "object") {
        const found = this.getFileByName(fileName, value);
        if (found) return found;
      }
    }

    return "";
  }
}

export class Golang implements FileHandler {
  projectName: string = "Portfolio API";
  getStructure(): FileTree {
    return {
      ".git": "",

      cmd: {
        "main.go": this.mainGo(),
      },
      internal: {
        routes: {
          "routes.go":
            'package routes\n\nimport (\n\t"net/http"\n\t"portfolio-api/internal/handlers"\n)\n\nfunc Setup() {\n\thttp.HandleFunc("/profile", handlers.Profile)\n\thttp.HandleFunc("/projects", handlers.Projects)\n}',
        },

        handlers: {
          "profile.go":
            'package handlers\n\nimport "net/http"\n\nfunc Profile(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set("Content-Type", "application/json")\n\tw.Write([]byte(`{"name":"Zero","role":"Backend Developer"}`))\n}',

          "projects.go":
            'package handlers\n\nimport "net/http"\n\nfunc Projects(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set("Content-Type", "application/json")\n\tw.Write([]byte(`[{"title":"API Portfolio","tech":"Golang"}]`))\n}',
        },

        models: {
          "profile.go":
            'package models\n\ntype Profile struct {\n\tName string `json:"name"`\n\tRole string `json:"role"`\n}',

          "project.go":
            'package models\n\ntype Project struct {\n\tTitle string `json:"title"`\n\tTech  string `json:"tech"`\n}',
        },
      },

      pkg: {
        response: {
          "json.go":
            'package response\n\nimport (\n\t"encoding/json"\n\t"net/http"\n)\n\nfunc JSON(w http.ResponseWriter, status int, data any) {\n\tw.Header().Set("Content-Type", "application/json")\n\tw.WriteHeader(status)\n\tjson.NewEncoder(w).Encode(data)\n}',
        },
      },

      ".gitignore": ".env\nbin/\n",

      "go.mod": "module portfolio-api\n\ngo 1.22\n",

      "go.sum": "",

      "README.md": "# Portfolio API\n\nSimple Golang backend untuk portfolio.",
    };
  }
  isFile(file: string): boolean {
    return file.match(/\./) ? true : false; // cari tanda "."
  }

  mainGo(): string {
    return `
package main

import (
\t"fmt"
\t"log"
\t"net/http"
\t"portfolio-api/internal/routes"
)

func main() {
\tfmt.Println("Starting Portfolio API on http://localhost:8080")

\t// Setup all routes
\troutes.Setup()

\t// Start HTTP server
\terr := http.ListenAndServe(":8080", nil)
\tif err != nil {
\t\tlog.Fatal("Server failed to start: ", err)
\t}
}
`;
  }

  /*
   * dapatkan isi file , dengan teknik ecursive traversal (DFS)
   * * example : this.getFile("main.js");  -> isi main.js
this.getFile("src/router/home/header.js"); -> "asasa"
this.getFile("src/model/model.js"); -> "ini model fle"

   */

  getFileByName(fileName: string, tree = this.getStructure()): string {
    for (const key in tree) {
      const value = tree[key];

      if (key === fileName && typeof value === "string") {
        return value;
      }

      if (typeof value === "object") {
        const found = this.getFileByName(fileName, value);
        if (found) return found;
      }
    }

    return "";
  }
  getProjectName(): string {
    return this.projectName;
  }
}

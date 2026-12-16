import "./ui/app.css";
import { App, FAIRU_REASONS } from "./App";
import { startApp } from "./osdk/startApp";

void startApp("network.awai.fairu", App, FAIRU_REASONS);

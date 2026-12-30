import { Routes } from '@angular/router';
import { TopicList } from './topic-list/topic-list';
import { TopicPage } from './topic-page/topic-page';

export const routes: Routes = [

    { path: '', component: TopicList },
    { path: 'topics/:id', component: TopicPage}

];

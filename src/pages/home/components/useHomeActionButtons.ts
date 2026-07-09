import { IIconName } from "@/components/base/icon.tsx";
import { useI18N } from "@/core/i18n";
import MusicSheet from "@/core/musicSheet";
import { ROUTE_PATH, useNavigate } from "@/core/router";
import Toast from "@/utils/toast";

type HomeActionButton = {
    iconName: IIconName;
    title: string;
    action: () => void;
};

export default function useHomeActionButtons(): HomeActionButton[] {
    const navigate = useNavigate();
    const { t } = useI18N();

    return [
        {
            iconName: "clock-outline",
            title: t("home.recentPlays"),
            action() {
                navigate(ROUTE_PATH.HISTORY);
            },
        },
        {
            iconName: "heart",
            title: t("home.myFavorites"),
            action() {
                navigate(ROUTE_PATH.LOCAL_SHEET_DETAIL, {
                    id: MusicSheet.defaultSheet.id,
                });
            },
        },
        {
            iconName: "playlist",
            title: t("home.myPlaylists"),
            action() {
                Toast.success(t("home.myPlaylistsHint"));
            },
        },
        {
            iconName: "fire",
            title: t("home.recommendSheet"),
            action() {
                navigate(ROUTE_PATH.RECOMMEND_SHEETS);
            },
        },
        {
            iconName: "trophy",
            title: t("home.topList"),
            action() {
                navigate(ROUTE_PATH.TOP_LIST);
            },
        },
        {
            iconName: "folder-music-outline",
            title: t("home.localMusic"),
            action() {
                navigate(ROUTE_PATH.LOCAL);
            },
        },
    ];
}

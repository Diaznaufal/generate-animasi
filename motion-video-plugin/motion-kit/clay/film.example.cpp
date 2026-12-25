// Starter film for clay-3d. Copy to <project>/src-3d/film.cpp and replace the sets, acting and camera.
// Bigger example (5 sets, lip movement, phone, charts): Animation Video repo, output/akal-dan-otak/kopi-lalu-tidur-3d/src-3d/kopi_full.cpp
#include "clay.h"

constexpr int FRAMES = 150;  // must equal composition.totalDurationFrames in production-spec.json
enum { STREET, CHART };

struct Film : Clay {
    Pose man, wife;

    void setup() override {
        if (set == STREET) {
            light(DAY);
            man.feet = V{-0.9, 0, -2.6};
            man.handR = mix(V{0.42, 0.95, -0.12}, V{0.2, 1.42, -0.42}, ease(t, {0.4, 0.9}, {0, 1}));  // lifts the cup
            man.eyes = ease(t, {1.6, 1.9}, {1, 0.1});
            man.droop = ease(t, {1.6, 2.0}, {0, 0.3});
            wife.feet = V{0.35, 0, -2.5}; wife.yaw = 0.35; wife.shirt = M_SHIRT_F; wife.bun = true;
            wife.mouth = 0.15 + 0.4 * std::abs(std::sin(t * 13));
            camKeys({
                {0.0, {0.4, 2.0, -9.5}, {0.0, 1.5, 0.0}, 46},
                {1.5, {0.0, 1.9, -8.0}, {-0.2, 1.4, 0.0}, 44},
                {1.5, {-0.6, 1.9, -5.4}, {-0.8, 1.6, -2.6}, 40},  // same time twice = cut
                {3.0, {-0.7, 1.85, -5.0}, {-0.85, 1.65, -2.6}, 40},
            });
        } else {
            light(NIGHT);
            camKeys({{0, {0.0, 1.95, -7.4}, {0.0, 1.35, 0.5}, 40}}, true);  // locked: overlay labels stay put
        }
    }

    D world(V p) const override {
        if (set == STREET) {
            D r{p.y, M_GROUND};
            static const double tr[][3] = {{-3.4, 3.6, 1.0}, {3.6, 5.2, 1.15}};
            trees(r, p, tr, 2);
            V cp = p - V{1.0, 0, 1.2};
            double bound = sdRoundBox(cp - V{0, 1.4, 0.2}, V{1.5, 1.45, 2.4}, 0.2);  // skip the car's detail when far away
            if (bound < 0.2) { D c = car(cp, M_CAR, true); if (c.d < r.d) r = c; } else un(r, bound, M_CAR);
            person(r, p, man);
            cup(r, p, man.feet + man.handR + V{0.0, -0.02, -0.12}, 0, true);
            person(r, p, wife);
            zzz(r, p, man.feet + V{0.3, 2.3, -0.2}, 2.0, 3.6);
            chip(r, p, V{-0.2, 3.35, -1.0}, "14:00", 0.07, pop(t, 0.3, 1.3));
            return r;
        }
        D r{p.y, M_FLOOR_N};
        un(r, 3.2 - p.z, M_WALL_N);
        un(r, sdRoundBox(p - V{0, 0.15, 0.6}, V{1.7, 0.15, 0.8}, 0.1), M_STAGE);
        struct Bar { double x, h, at; Mat m; } bars[] = {{-0.95, 2.3, 3.6, M_BAR_P}, {0.0, 1.2, 3.9, M_BAR_K}, {0.95, 0.5, 4.2, own(0)}};
        for (auto& b : bars) {
            double h = b.h * pop(t, b.at);
            if (h > 0.01) un(r, sdRoundBox(p - V{b.x, 0.3 + h / 2, 0.55}, V{0.3, std::max(h / 2, 0.06), 0.3}, 0.06), b.m);
        }
        return r;
    }
};

int main(int argc, char** argv) {
    paint(0, 0x5DB37E);  // this video's own colour, used as own(0)
    return clayMain<Film>(argc, argv, {FRAMES, {{0, STREET, 0}, {90, CHART, 20}}});
}
